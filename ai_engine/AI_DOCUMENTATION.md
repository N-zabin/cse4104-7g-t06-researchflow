# ResearchFlow AI Engine

## Overview & Stack
The `ai_engine` module provides standalone utilities for extracting text from academic PDFs, analyzing papers, generating literature-review matrix entries, and comparing multiple papers for potential research gaps.

- **AI Platform:** Google Gemini API (`google-genai` Python SDK)
- **Model Configuration:** Read dynamically from `GEMINI_MODEL` (no hardcoded model name)
- **Workflow Orchestration:** LangGraph
- **PDF Extraction:** PyMuPDF (`pymupdf`) — selectable text only (no OCR)
- **HTTP & Environment:** `httpx` (timeout handling) and `python-dotenv`

## Environment Configuration
Define these variables in your local `.env` file or deployment environment:

```dotenv
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=your_supported_model_name
GEMINI_TIMEOUT_MS=60000
```

- `GEMINI_TIMEOUT_MS` is optional, defaults to `60000` ms, and must be a positive integer.
- Never commit `.env` or expose API keys in logs, screenshots, reports, or Git history.

## Core Modules & Workflow
1. **`pdf_extractor.py`** — Validates the file path (non-empty, exists, is a file, `.pdf` extension), rejects encrypted or text-empty PDFs, and extracts selectable text with page markers (`--- Page N ---`).
2. **`research_workflow.py`** — Runs a single-node LangGraph workflow (`START -> analyze_paper -> END`) to extract objectives, methodology, datasets, main findings, limitations, and source references.
3. **`matrix_generator.py`** — Converts a validated paper analysis into a concise Literature Review Matrix entry (Method Summary, Dataset Summary, Findings, Limitations, Source Reference).
4. **`research_gap_analyzer.py`** — Compares at least two non-empty paper analyses to suggest common and paper-specific limitations, future research directions, tentative gaps, and supporting paper references.
5. **`gemini_client.py`** — Initializes the Gemini client lazily (so Django startup does not fail if the key is unset), applies request timeouts, sends prompts to `GEMINI_MODEL`, and returns validated text responses.

## Prompt Engineering
- **System-style Rules:** All prompts frame the model as an evidence-focused academic assistant. They prohibit inventing facts, metrics, citations, datasets, or page numbers, require marking missing details as unavailable, and distinguish author claims from interpretation.
- **Inputs:** Extracted PDF text (for paper analysis) or previously generated analyses (for matrix and gap generation).
- **Outputs:** Structured, human-readable text rather than strict JSON:
  - *Paper analysis:* 6 labeled research sections with page references when markers exist.
  - *Matrix entry:* 5 concise fields preserving reported numerical results.
  - *Gap analysis:* Tentative gap suggestions tied back to the supplied papers, noting insufficient evidence or disagreements.

Because outputs are plain text, backend code should not assume headings or formatting will always be identical.

## Input Validation & Error Handling
- Empty or invalid prompts, paper text, and matrix inputs raise `ValueError`.
- Gap analysis rejects non-list/tuple inputs (`TypeError`) and fewer than two non-empty analyses (`ValueError`).
- Missing PDF paths raise `FileNotFoundError`; non-file paths, non-PDF extensions, password-protected PDFs, and scanned/image-only PDFs raise `ValueError`.
- Gemini errors are mapped to safe, actionable exceptions without exposing API keys or provider internals:
  - `401` / `403` authentication failure → `RuntimeError`
  - `429` rate limit / quota exceeded → `RuntimeError`
  - `408` / `504`, `TimeoutError`, or `httpx.TimeoutException` → `TimeoutError`
  - Other API errors, network failures, or empty responses → `RuntimeError`

The backend should catch these exceptions and return clean HTTP error responses.

## Limitations & Verification
- Scanned or image-only PDFs are not processed (no OCR).
- AI outputs (summaries, metrics, page numbers, and gap suggestions) may contain errors and must be verified against the original papers before academic use.
- Citations and factual claims are not checked against external databases.
- Retry/backoff logic, strict JSON schema validation, persistent storage, and UI rendering belong in the backend/application layer rather than these standalone modules.

## Manual Test Checklist
1. Extract a text-based PDF and verify `--- Page N ---` markers appear.
2. Test a missing path, non-PDF file, encrypted PDF, and scanned PDF to confirm each is rejected cleanly.
3. Run paper analysis and cross-check numerical results and page citations against the source PDF.
4. Generate a matrix entry from a valid analysis and test rejection of an empty string.
5. Call gap analysis with zero or one valid analysis (expects `ValueError`), then with two or more valid analyses.
6. Test missing/invalid `GEMINI_API_KEY` or `GEMINI_MODEL` and confirm no secret is leaked in errors.
7. Simulate quota, timeout (`httpx.TimeoutException`), and network errors using mocks rather than exhausting live quota.
