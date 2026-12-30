"""Identify tentative research gaps across multiple paper analyses."""

from ai_engine.gemini_client import generate_response


def analyze_research_gaps(paper_analyses: list[str]) -> str:
    if not isinstance(paper_analyses, (list, tuple)):
        raise TypeError("paper_analyses must be a list or tuple of analysis strings.")

    valid_analyses = [
        analysis.strip()
        for analysis in paper_analyses
        if isinstance(analysis, str) and analysis.strip()
    ]
    if len(valid_analyses) < 2:
        raise ValueError("At least two non-empty paper analyses are required to compare research gaps.")

    combined_analyses = "\n\n".join(
        f"Paper {index + 1}:\n{analysis}"
        for index, analysis in enumerate(valid_analyses)
    )
    prompt = f"""
Compare the following academic paper analyses and identify potential research gaps.

Include:
1. Common and paper-specific limitations
2. Areas needing further research
3. Potential research gaps
4. Supporting paper references or evidence, when available

Rules:
- Use only the supplied analyses; do not add outside claims.
- Do not invent facts, citations, or references.
- State when evidence is insufficient or papers disagree.
- Present gaps as tentative suggestions, not proven discoveries.
- Identify which paper(s) support each suggested gap.
- Human researchers must verify all suggestions against the original papers.

Paper analyses:
{combined_analyses}
""".strip()

    result = generate_response(prompt)
    if not isinstance(result, str) or not result.strip():
        raise RuntimeError("The AI did not generate a valid research-gap analysis.")
    return result.strip()
