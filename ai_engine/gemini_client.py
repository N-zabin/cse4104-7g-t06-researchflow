"""Gemini client helpers used by the ResearchFlow AI engine."""

import os
from functools import lru_cache

import httpx

from dotenv import load_dotenv
from google import genai
from google.genai import types
from google.genai.errors import APIError


@lru_cache(maxsize=1)
def get_gemini_client():
    """Create the Gemini client lazily so Django can start without an API key."""
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise ValueError(
            "GEMINI_API_KEY is not configured. Add it to your environment variables."
        )

    timeout_ms = int(os.getenv("GEMINI_TIMEOUT_MS", "60000"))
    if timeout_ms <= 0:
        raise ValueError("GEMINI_TIMEOUT_MS must be a positive integer.")

    return genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(timeout=timeout_ms),
    )


def generate_response(prompt: str) -> str:
    """Generate text with Gemini and raise actionable errors on failure.

    GEMINI_TIMEOUT_MS controls the request timeout in milliseconds (default 60000).
    Provider errors are re-raised with a safe, actionable message; API keys are
    never included in these messages.
    """
    if not isinstance(prompt, str) or not prompt.strip():
        raise ValueError("Prompt must be a non-empty string.")

    load_dotenv()
    model_name = os.getenv("GEMINI_MODEL", "").strip()
    if not model_name:
        raise ValueError("GEMINI_MODEL is not configured in the environment.")

    client = get_gemini_client()
    try:
        response = client.models.generate_content(
            model=model_name,
            contents=prompt.strip(),
        )
    except APIError as error:
        status_code = getattr(error, "code", None) or getattr(error, "status_code", None)
        if status_code == 401 or status_code == 403:
            raise RuntimeError(
                "Gemini authentication failed. Check that GEMINI_API_KEY is valid and enabled."
            ) from error
        if status_code == 429:
            raise RuntimeError(
                "Gemini rate limit or quota reached. Wait and try again, or check your API quota."
            ) from error
        if status_code in (408, 504):
            raise TimeoutError(
                "Gemini request timed out. Try again with a shorter paper or later."
            ) from error
        raise RuntimeError(
            f"Gemini API request failed (status {status_code or 'unknown'}). Check the model, API service, and network."
        ) from error
    except (TimeoutError, httpx.TimeoutException):
        raise TimeoutError("Gemini request timed out. Please try again.") from None
    except Exception as error:
        # Avoid returning provider internals or secrets to the UI.
        raise RuntimeError(
            "Could not connect to Gemini. Check your internet connection and try again."
        ) from error

    result = getattr(response, "text", None)
    if not isinstance(result, str) or not result.strip():
        raise RuntimeError("Gemini returned an empty response. Please try again.")
    return result.strip()
