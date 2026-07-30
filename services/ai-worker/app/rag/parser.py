import io
import logging
import pypdf

logger = logging.getLogger("OmniPulse_Worker_Parser")

def parse_and_chunk_file(file_bytes: bytes, filename: str, chunk_size: int = 400, overlap: int = 40) -> list[str]:
    """
    Dosya türüne göre metni çıkarır ve çakışmalı (sliding window) parçalara böler.
    """
    text = ""
    if filename.lower().endswith(".pdf"):
        try:
            reader = pypdf.PdfReader(io.BytesIO(file_bytes))
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
        except Exception as e:
            logger.warning(f"PDF pypdf ile okunamadı, raw text deneniyor: {e}")
            text = file_bytes.decode("utf-8", errors="ignore")
    else:
        text = file_bytes.decode("utf-8", errors="ignore")

    words = text.split()
    if not words:
        return []

    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk:
            chunks.append(chunk)
        if i + chunk_size >= len(words):
            break

    return chunks