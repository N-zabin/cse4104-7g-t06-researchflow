import pymupdf
from pathlib import Path


def extract_text_from_pdf(pdf_path):
    """
    Extract text from a PDF file.
    Returns the extracted text as a string.
    """

    pdf_path = Path(pdf_path)

    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF file not found: {pdf_path}")

    if pdf_path.suffix.lower() != ".pdf":
        raise ValueError("Only PDF files are supported.")

    extracted_text = []

    try:
        with pymupdf.open(pdf_path) as pdf:
            for page_number, page in enumerate(pdf, start=1):
                page_text = page.get_text()

                if page_text.strip():
                    extracted_text.append(
                        f"\n--- Page {page_number} ---\n{page_text}"
                    )

    except Exception as error:
        raise RuntimeError(f"Could not read PDF: {error}") from error

    result = "\n".join(extracted_text)

    if not result.strip():
        raise ValueError("No readable text found in this PDF.")

    return result