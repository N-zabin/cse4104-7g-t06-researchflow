
import os
from functools import lru_cache

from dotenv import load_dotenv
from google import genai


@lru_cache(maxsize=1)
def get_gemini_client():
    """
    Initialize the Gemini client only when an AI request is made.
    This prevents Django from failing during startup if the API key
    is not configured yet.
    """
    load_dotenv()

    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise ValueError(
            "GEMINI_API_KEY is not configured. "
            "Please add it to your environment variables."
        )

    return genai.Client(api_key=api_key)


def generate_response(prompt: str) -> str:
    """
    Generate a response using the configured Gemini model.
    The model name is read from the environment instead of
    being hardcoded.
    """
    if not isinstance(prompt, str) or not prompt.strip():
        raise ValueError("Prompt must be a non-empty string.")

    load_dotenv()

    model_name = os.getenv("GEMINI_MODEL")

    if not model_name:
        raise ValueError(
            "GEMINI_MODEL is not configured. "
            "Please add a supported Gemini model name to your environment."
        )

    client = get_gemini_client()

    response = client.models.generate_content(
        model=model_name,
        contents=prompt
    )

    result = getattr(response, "text", None)

    if not result or not result.strip():
        raise RuntimeError(
            "Gemini returned an empty response. Please try again."
        )

    return result.strip()
