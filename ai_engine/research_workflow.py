from typing import TypedDict
from langgraph.graph import StateGraph, START, END

from ai_engine.gemini_client import generate_response


class ResearchState(TypedDict):
    paper_text: str
    analysis: str


def analyze_paper(state: ResearchState):
    prompt = f"""
    Analyze the following academic paper.

    Identify:
    1. Research objectives
    2. Methodology
    3. Datasets used
    4. Main findings
    5. Limitations
    6. Source References

- Identify the page number supporting each important finding.
- Include relevant source references wherever available.
- If a page number or source reference is unavailable, clearly mention it.
- Never invent citations, page numbers, or references.

    Clearly mention if any information is not available.
    Do not invent information.

    Paper content:
    {state['paper_text']}
    """

    result = generate_response(prompt)

    return {"analysis": result}


# Create LangGraph workflow
workflow = StateGraph(ResearchState)

workflow.add_node("analyze_paper", analyze_paper)

workflow.add_edge(START, "analyze_paper")
workflow.add_edge("analyze_paper", END)

research_app = workflow.compile()


def run_research_analysis(paper_text: str):
    result = research_app.invoke({
        "paper_text": paper_text,
        "analysis": ""
    })

    return result["analysis"]