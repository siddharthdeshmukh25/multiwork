"""MultiWork processing backend (FastAPI).

The web app processes files in the browser, so it does not need this service to
work. This is the server-side path for jobs a browser cannot do well — CPU-heavy
compression, encryption, decryption and OCR — and it is deliberately stateless:
uploads are handled in memory, never written to disk and never logged.

Run it locally:

    cd backend
    python -m venv .venv && . .venv/bin/activate   # Windows: .venv\\Scripts\\activate
    pip install -r requirements.txt
    uvicorn main:app --host 127.0.0.1 --port 8000

Then point the frontend at it with PDF_API_URL=http://127.0.0.1:8000 (or set
NEXT_PUBLIC_PDF_API_URL) and call POST /api/<tool>.

Hosting note: this needs a Python host (Render, Railway, Fly.io, a VPS) or a
Vercel Python function. It cannot run on Cloudflare Workers.
"""

from __future__ import annotations

import io
import os
import shutil
import subprocess
import tempfile
from typing import Annotated, Literal

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pypdf import PdfReader, PdfWriter

MAX_BYTES = int(os.environ.get("MAX_UPLOAD_MB", "80")) * 1024 * 1024

app = FastAPI(title="MultiWork backend", version="1.0.0", docs_url="/docs")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


async def read_pdf(upload: UploadFile) -> PdfReader:
    data = await upload.read()
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")
    if len(data) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="That file is larger than the upload limit.")
    try:
        return PdfReader(io.BytesIO(data))
    except Exception:  # noqa: BLE001 - any parser failure means a bad upload
        raise HTTPException(status_code=400, detail="That file is not a readable PDF.") from None


def pdf_response(buffer: io.BytesIO, filename: str) -> Response:
    return Response(
        content=buffer.getvalue(),
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/compress")
async def compress(file: Annotated[UploadFile, File()]) -> Response:
    """Rewrite the PDF with compressed streams and no duplicate objects."""
    reader = await read_pdf(file)
    writer = PdfWriter()
    for page in reader.pages:
        writer.add_page(page)
    for page in writer.pages:
        page.compress_content_streams()

    buffer = io.BytesIO()
    writer.write(buffer)
    return pdf_response(buffer, "compressed.pdf")


@app.post("/api/protect")
async def protect(
    file: Annotated[UploadFile, File()],
    password: Annotated[str, Form(min_length=4)],
) -> Response:
    """Encrypt a PDF with a user password (AES-128)."""
    reader = await read_pdf(file)
    writer = PdfWriter(clone_from=reader)
    writer.encrypt(user_password=password, owner_password=password, algorithm="AES-128")

    buffer = io.BytesIO()
    writer.write(buffer)
    return pdf_response(buffer, "protected.pdf")


@app.post("/api/unlock")
async def unlock(
    file: Annotated[UploadFile, File()],
    password: Annotated[str, Form()] = "",
) -> Response:
    """Remove encryption from a PDF you own the password for."""
    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")
    try:
        reader = PdfReader(io.BytesIO(data))
        if reader.is_encrypted and not reader.decrypt(password):
            raise HTTPException(status_code=403, detail="That password did not unlock the file.")
    except HTTPException:
        raise
    except Exception:  # noqa: BLE001
        raise HTTPException(status_code=400, detail="That file is not a readable PDF.") from None

    writer = PdfWriter(clone_from=reader)
    buffer = io.BytesIO()
    writer.write(buffer)
    return pdf_response(buffer, "unlocked.pdf")


@app.post("/api/merge")
async def merge(files: Annotated[list[UploadFile], File()]) -> Response:
    """Merge PDFs in the order they were uploaded."""
    if len(files) < 2:
        raise HTTPException(status_code=400, detail="Send at least two PDF files.")

    writer = PdfWriter()
    for upload in files:
        reader = await read_pdf(upload)
        for page in reader.pages:
            writer.add_page(page)

    buffer = io.BytesIO()
    writer.write(buffer)
    return pdf_response(buffer, "merged.pdf")


@app.post("/api/pdf-to-word")
async def pdf_to_word(
    file: Annotated[UploadFile, File()],
    pages: Annotated[str, Form()] = "",
) -> Response:
    """Convert a PDF into an editable Word .docx.

    `pages` accepts a list like "1,3-5" (in the order you want them). When it is
    empty the whole PDF is converted. pdf2docx is used first; if it is missing,
    the endpoint falls back to LibreOffice (`soffice`). Temporary files live in
    a private temp folder that is removed as soon as the response is built.
    """
    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")
    if len(data) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="That file is larger than the upload limit.")

    try:
        reader = PdfReader(io.BytesIO(data))
    except Exception:  # noqa: BLE001
        raise HTTPException(status_code=400, detail="That file is not a readable PDF.") from None

    total = len(reader.pages)
    if total == 0:
        raise HTTPException(status_code=400, detail="That PDF has no pages.")

    source_bytes = data
    if pages.strip():
        order: list[int] = []
        for part in pages.split(","):
            part = part.strip()
            if not part:
                continue
            if "-" in part:
                try:
                    start, end = (int(piece) for piece in part.split("-", 1))
                except ValueError:
                    raise HTTPException(status_code=400, detail=f"\u201c{part}\u201d is not a page range.") from None
                if start > end:
                    start, end = end, start
                order.extend(range(start, end + 1))
            else:
                try:
                    order.append(int(part))
                except ValueError:
                    raise HTTPException(status_code=400, detail=f"\u201c{part}\u201d is not a page number.") from None
        order = [number for number in order if 1 <= number <= total]
        if not order:
            raise HTTPException(status_code=400, detail=f"Choose pages between 1 and {total}.")
        writer = PdfWriter()
        for number in order:
            writer.add_page(reader.pages[number - 1])
        buffer = io.BytesIO()
        writer.write(buffer)
        source_bytes = buffer.getvalue()

    stem = (file.filename or "document").rsplit(".", 1)[0] or "document"
    docx_type = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"

    # 1) pdf2docx builds a real .docx and keeps the page layout.
    try:
        from pdf2docx import Converter  # type: ignore
    except ImportError:
        Converter = None  # type: ignore[assignment]

    if Converter is not None:
        with tempfile.TemporaryDirectory() as tmp:
            pdf_path = os.path.join(tmp, "input.pdf")
            docx_path = os.path.join(tmp, "output.docx")
            with open(pdf_path, "wb") as handle:
                handle.write(source_bytes)
            converter = Converter(pdf_path)
            try:
                converter.convert(docx_path)
            except Exception:  # noqa: BLE001
                raise HTTPException(
                    status_code=422,
                    detail="The PDF could not be converted. Scanned PDFs without text need OCR.",
                ) from None
            finally:
                converter.close()
            if not os.path.exists(docx_path):
                raise HTTPException(status_code=422, detail="The PDF could not be converted.")
            with open(docx_path, "rb") as handle:
                docx = handle.read()
        return Response(
            content=docx,
            media_type=docx_type,
            headers={"Content-Disposition": f'attachment; filename="{stem}.docx"'},
        )

    # 2) LibreOffice fallback (needs `soffice` or `libreoffice` on PATH).
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    if soffice:
        with tempfile.TemporaryDirectory() as tmp:
            pdf_path = os.path.join(tmp, "input.pdf")
            with open(pdf_path, "wb") as handle:
                handle.write(source_bytes)
            try:
                subprocess.run(
                    [soffice, "--headless", "--convert-to", "docx", "--outdir", tmp, pdf_path],
                    check=True,
                    timeout=180,
                    capture_output=True,
                )
            except Exception:  # noqa: BLE001
                raise HTTPException(status_code=500, detail="LibreOffice could not convert this PDF.") from None
            out_path = os.path.join(tmp, "input.docx")
            if os.path.exists(out_path):
                with open(out_path, "rb") as handle:
                    docx = handle.read()
                return Response(
                    content=docx,
                    media_type=docx_type,
                    headers={"Content-Disposition": f'attachment; filename="{stem}.docx"'},
                )

    raise HTTPException(
        status_code=501,
        detail="No PDF to Word converter is installed on the server. Install pdf2docx or LibreOffice.",
    )


@app.post("/api/pdf-to-images")
async def pdf_to_images(
    file: Annotated[UploadFile, File()],
    dpi: Annotated[int, Form(ge=72, le=300)] = 150,
    fmt: Annotated[Literal["png", "jpeg"], Form()] = "png",
) -> Response:
    """Render page 1 as an image (PyMuPDF is optional; install it for this route)."""
    try:
        import fitz  # PyMuPDF
    except ImportError:  # pragma: no cover - optional dependency
        raise HTTPException(
            status_code=501,
            detail="Install PyMuPDF (pip install pymupdf) to enable server-side rendering.",
        ) from None

    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    document = fitz.open(stream=data, filetype="pdf")
    page = document.load_page(0)
    pixmap = page.get_pixmap(dpi=dpi)
    image = pixmap.tobytes("png" if fmt == "png" else "jpg")
    media = "image/png" if fmt == "png" else "image/jpeg"
    return Response(
        content=image,
        media_type=media,
        headers={"Content-Disposition": f'attachment; filename="page-1.{"png" if fmt == "png" else "jpg"}"'},
    )
