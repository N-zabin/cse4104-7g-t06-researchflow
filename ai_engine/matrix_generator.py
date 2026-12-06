from ai_engine.gemini_client import generate_response


def generate_matrix_entry(paper_analysis: str):
    prompt = f"""
    Convert the following paper analysis into a structured
    Literature Review Matrix entry.

    Extract these fields:

    1. Method Summary
    2. Dataset Summary
    3. Findings
    4. Limitations
    5. Source Reference

    Rules:
    - Use only information from the provided analysis.
    - Do not invent missing information.
    - Clearly write "Not available" if information is missing.
    - Keep each field concise and clear.

    Paper Analysis:
    {paper_analysis}
    """

    return generate_response(prompt)