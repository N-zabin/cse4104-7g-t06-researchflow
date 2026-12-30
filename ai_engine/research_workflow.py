"""LangGraph workflow for analysing an academic paper."""

from typing import TypedDict

from langgraph.graph import END, START, StateGraph

from ai_engine.gemini_client import generate_response


class ResearchState(TypedDict):
    paper_text: str
    analysis: str


ANALYSIS_PROMPT_TEMPLATE = """
You are an academic research assistant. Analyse the supplied paper and report:
1. Research objectives
2. Methodology
3. Datasets used
4. Main findings
5. Limitations
6. Source references

Rules:
- Identify page numbers supporting important findings only when page markers are present.
- Use only evidence in the supplied paper text.
- Never invent results, citations, references, datasets, or page numbers.
- If information is absent or cannot be verified, write "Not available in the provided text".
- Distinguish the authors' claims from your interpretation.
- Keep the analysis clear and structured.

Paper content:
{paper_text}
""".strip()


def analyze_paper(state: ResearchState):
    paper_text = state.get("paper_text", "")
    if not isinstance(paper_text, str) or not paper_text.strip():
        raise ValueError("Paper text must be a non-empty string.")

    result = generate_response(ANALYSIS_PROMPT_TEMPLATE.format(paper_text=paper_text.strip()))
    if not isinstance(result, str) or not result.strip():
        raise ValueError("AI analysis is empty or invalid.")
    return {"analysis": result.strip()}


workflow = StateGraph(ResearchState)
workflow.add_node("analyze_paper", analyze_paper)
workflow.add_edge(START, "analyze_paper")
workflow.add_edge("analyze_paper", END)
research_app = workflow.compile()


def run_research_analysis(paper_text: str) -> str:
    """Run the paper-analysis graph and return a non-empty analysis string."""
    if not isinstance(paper_text, str) or not paper_text.strip():
        raise ValueError("Paper text must be a non-empty string.")
    result = research_app.invoke({"paper_text": paper_text.strip(), "analysis": ""})
    analysis = result.get("analysis") if isinstance(result, dict) else None
    if not isinstance(analysis, str) or not analysis.strip():
        raise RuntimeError("The research workflow did not produce a valid analysis.")
    return analysis.strip()
