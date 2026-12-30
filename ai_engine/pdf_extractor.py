"""Text extraction for text-based PDF research papers (OCR is not supported)."""

from pathlib import Path

import pymupdf


def extract_text_from_pdf(pdf_path) -> str:
    """Extract page-labelled text from a PDF file.

    Raises FileNotFoundError for a missing path, ValueError for an invalid or
    text-empty PDF, and RuntimeError when the PDF cannot be opened/read.
    """
    if not pdf_path:
        raise ValueError("A PDF file path is required.")

    path = Path(pdf_path).expanduser()
    if not path.exists():
        raise FileNotFoundError(f"PDF file not found: {path}")
    if not path.is_file():
        raise ValueError("The supplied PDF path must point to a file.")
    if path.suffix.lower() != ".pdf":
        raise ValueError("Only PDF files are supported.")

    extracted_pages = []
    try:
        with pymupdf.open(path) as pdf:
            if pdf.is_encrypted:
                raise ValueError("This PDF is password-protected and cannot be read.")
            for page_number, page in enumerate(pdf, start=1):
                page_text = page.get_text("text")
                if page_text and page_text.strip():
                    extracted_pages.append(
                        f"\n--- Page {page_number} ---\n{page_text.strip()}"
                    )
    except ValueError:
        raise
    except Exception as error:
        raise RuntimeError("Could not read this PDF. Check that the file is valid and not corrupted.") from error

    result = "\n".join(extracted_pages).strip()
    if not result:
        raise ValueError(
            "No selectable text was found in this PDF. It may be scanned; OCR is not supported by this version."
        )
    return result
