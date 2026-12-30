"""Generate one literature-review matrix entry from a paper analysis."""

from ai_engine.gemini_client import generate_response


def generate_matrix_entry(paper_analysis: str) -> str:
    if not isinstance(paper_analysis, str) or not paper_analysis.strip():
        raise ValueError("Paper analysis must be a non-empty string.")

    prompt = f"""
Convert the supplied paper analysis into a concise Literature Review Matrix entry.

Required fields:
1. Method Summary
2. Dataset Summary
3. Findings
4. Limitations
5. Source Reference

Rules:
- Use only information in the supplied analysis.
- Do not invent or infer missing details.
- For missing information, write "Not available in the provided analysis".
- Preserve reported numerical results accurately and identify them as reported results.
- Keep each field concise and clear.

Paper analysis:
{paper_analysis.strip()}
""".strip()

    result = generate_response(prompt)
    if not isinstance(result, str) or not result.strip():
        raise RuntimeError("The AI did not generate a valid literature matrix entry.")
    return result.strip()
