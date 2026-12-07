from ai_engine.gemini_client import generate_response


def analyze_research_gaps(paper_analyses: list[str]):
    if not paper_analyses:
        raise ValueError("At least one paper analysis is required.")

    combined_analyses = "\n\n".join(
        f"Paper {i + 1}:\n{analysis}"
        for i, analysis in enumerate(paper_analyses)
    )

    prompt = f"""
    Analyze the following academic paper analyses
    and identify potential research gaps.

    Identify:
    1. Common limitations across the papers.
    2. Areas that need further research.
    3. Potential research gaps.
    4. Supporting paper references for each gap, if available.

    Rules:
    - Use only the provided paper analyses.
    - Do not invent facts, citations, or references.
    - Clearly mention when evidence is insufficient.
    - Present research gaps as suggestions, not proven discoveries.
    - Human researchers must verify all suggestions.

    Paper Analyses:
    {combined_analyses}
    """

    return generate_response(prompt)