# ResearchFlow AI Engine 

## Platform and model
- AI platform: Google Gemini API (`google-genai` Python SDK).
- Model: configured through `GEMINI_MODEL` in the environment; the code does not hardcode a model name.
- Workflow orchestration: LangGraph.
- PDF text extraction: PyMuPDF. This implementation extracts selectable text only; it does not perform OCR on scanned PDFs.

## Environment configuration
Set these variables in the project's local `.env` file or deployment environment:

```dotenv
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=your_supported_model_name
GEMINI_TIMEOUT_MS=60000
```

Never commit `.env` or expose API keys in screenshots, reports, logs, or Git history. `GEMINI_TIMEOUT_MS` is optional and defaults to 60000 milliseconds.

## Features
1. Extract text from PDF files and label extracted content with page numbers.
2. Analyse a paper for research objectives, methodology, datasets, findings, limitations, and references.
3. Generate a literature-review matrix entry containing method, dataset, findings, limitations, and source reference.
4. Compare at least two paper analyses to suggest common limitations and potential research gaps.

## AI workflow
1. A PDF path is validated and opened by `pdf_extractor.py`.
2. PyMuPDF extracts selectable text and page markers.
3. `research_workflow.py` sends the paper text through a one-node LangGraph workflow.
4. `matrix_generator.py` converts a validated analysis into a matrix entry.
5. `research_gap_analyzer.py` compares at least two non-empty paper analyses.
6. `gemini_client.py` sends prompts to the configured Gemini model and checks the response.

## Prompt engineering
### System-style instructions
The prompts establish the role of an academic research assistant and require evidence-based extraction. They instruct the model not to invent facts, citations, references, datasets, or page numbers and to mark unavailable information explicitly.

### User prompt
The user prompt is formed from the extracted paper text or previous paper analysis. The analysis prompt requests objectives, methodology, datasets, findings, limitations, and references. The matrix prompt requests five matrix fields. The gap prompt requests shared and paper-specific limitations, future research areas, suggested gaps, and supporting evidence.

### Expected output
- Paper analysis: six clearly labelled research-analysis sections.
- Matrix entry: Method Summary, Dataset Summary, Findings, Limitations, Source Reference.
- Gap analysis: limitations, future research areas, potential gaps, and supporting evidence tied to the supplied papers.

The model currently returns human-readable text, not a strict machine-validated JSON schema. Backend code should not assume that headings or formatting are always identical.

## Input and error handling
- Empty prompts and empty paper text are rejected with `ValueError`.
- Missing PDF files raise `FileNotFoundError`.
- Unsupported file types, encrypted PDFs, and PDFs with no selectable text are rejected.
- Gemini authentication, quota/rate-limit, timeout, API, network, and empty-response failures raise actionable exceptions.
- The backend should catch these exceptions and return safe HTTP error responses without exposing credentials or provider internals.

## Limitations and human verification
- Scanned PDFs are not OCR-processed.
- AI-generated summaries, metrics, page references, and research-gap suggestions can be wrong. Verify them against the original papers before academic submission.
- The AI engine does not independently verify citations or factual claims against external databases.
- Rate-limit retry/backoff policy, strict structured-output validation, persistent analysis storage, and frontend presentation are backend/application integration tasks, not implemented by these standalone modules.

## Suggested manual tests
1. Extract a known text-based PDF and confirm page markers are present.
2. Try a missing path, non-PDF file, encrypted PDF, and scanned/image-only PDF.
3. Run paper analysis and compare every numerical result and page reference with the original paper.
4. Generate a matrix from a non-empty analysis.
5. Call gap analysis with fewer than two valid analyses and confirm it rejects the input; then test with two or more analyses.
6. Temporarily test missing/invalid API configuration and verify that no key is printed.
7. Test quota/network/timeout failures through controlled mocks or the backend test suite; do not intentionally exhaust a real API quota.
