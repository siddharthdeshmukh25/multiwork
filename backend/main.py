"""MultiWork processing backend (FastAPI).

The web app processes most files in the browser, so it does not need this
service to work. This is the server-side path for jobs a browser cannot do well
— PDF to Word, CPU-heavy compression, encryption, decryption and OCR. Uploads
are handled in memory, never logged, and PDF to Word temp files live in a
private folder that is deleted right after the response is built.

Run it locally:

    cd backend
    python -m venv .venv && . .venv/bin/activate   # Windows: .venv\\\\Scripts\\\\activate
    pip install -r requirements.txt
    uvicorn main:app --host 127.0.0.1 --port 8000

Then point the frontend at it with NEXT_PUBLIC_PDF_API_URL=http://127.0.0.1:8000
and call POST /api/<tool>.

Hosting note: this needs a Python host (Hostinger VPS or shared Python app).
It cannot run on Cloudflare Workers.
"""

from __future__ import annotations

import io
import json
import os
import secrets
import shutil
import subprocess
import tempfile
import threading
import time
from typing import Annotated, Literal

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pypdf import PdfReader, PdfWriter

MAX_BYTES = int(os.environ.get("MAX_UPLOAD_MB", "80")) * 1024 * 1024
# Uploaded PDFs waiting for PDF to Word stay in RAM for this long, then expire.
UPLOAD_TTL = int(os.environ.get("UPLOAD_TTL_SECONDS", "900"))
MAX_STORED_UPLOADS = 24

app = FastAPI(title="MultiWork backend", version="1.1.0", docs_url="/docs")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("ALLOWED_ORIGINS", "*").split(","),
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)

# token -> (expires_at, pdf bytes, original filename)
_uploads: dict[str, tuple[float, bytes, str]] = {}
_uploads_lock = threading.Lock()

DOCX_TYPE = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"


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


def parse_pdf(data: bytes) -> PdfReader:
    if not data:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")
    if len(data) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="That file is larger than the upload limit.")
    try:
        return PdfReader(io.BytesIO(data))
    except Exception:  # noqa: BLE001
        raise HTTPException(status_code=400, detail="That file is not a readable PDF.") from None


def pdf_response(buffer: io.BytesIO, filename: str) -> Response:
    return Response(
        content=buffer.getvalue(),
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


def release_upload(token: str) -> None:
    if token:
        with _uploads_lock:
            _uploads.pop(token, None)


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


@app.post("/api/pdf-upload")
async def pdf_upload(file: Annotated[UploadFile, File()]) -> dict[str, object]:
    """Validate a PDF for PDF to Word and keep it in memory for editing.

    Returns a short-lived token. The editor opens after this call succeeds, so
    the site can tell the user when the server is down before any editing work.
    """
    data = await file.read()
    reader = parse_pdf(data)
    total = len(reader.pages)
    if total == 0:
        raise HTTPException(status_code=400, detail="That PDF has no pages.")

    token = secrets.token_urlsafe(18)
    name = file.filename or "document.pdf"
    now = time.time()
    with _uploads_lock:
        for key, entry in list(_uploads.items()):
            if entry[0] < now:
                _uploads.pop(key, None)
        while len(_uploads) >= MAX_STORED_UPLOADS:
            oldest = min(_uploads, key=lambda key: _uploads[key][0])
            _uploads.pop(oldest, None)
        _uploads[token] = (now + UPLOAD_TTL, data, name)
    return {"token": token, "pages": total, "name": name}


@app.post("/api/pdf-to-word")
async def pdf_to_word(
    token: Annotated[str, Form()] = "",
    pages: Annotated[str, Form()] = "",
    rotations: Annotated[str, Form()] = "",
    file: Annotated[UploadFile | None, File()] = None,
) -> Response:
    """Convert a PDF into an editable Word .docx.

    Send either `token` (from /api/pdf-upload) or `file`.
    - `pages`: list like "1,3-5" in the order you want them; empty means all.
    - `rotations`: JSON map of page number to clockwise degrees, e.g. {"2":90}.
      Rotated pages are placed in the .docx as a picture of the rotated page.
    pdf2docx is used first; if it is missing, LibreOffice (`soffice`) is tried.
    Temporary files live in a private temp folder that is removed right away.
    """
    stored_token = token.strip()
    if stored_token:
        with _uploads_lock:
            entry = _uploads.get(stored_token)
        if entry is None or entry[0] < time.time():
            release_upload(stored_token)
            raise HTTPException(
                status_code=410, detail="The upload expired. Please upload the PDF again."
            )
        data, filename = entry[1], entry[2]
    else:
        if file is None:
            raise HTTPException(status_code=400, detail="Send a PDF file or an upload token.")
        data = await file.read()
        filename = file.filename or "document.pdf"

    reader = parse_pdf(data)
    total = len(reader.pages)
    if total == 0:
        raise HTTPException(status_code=400, detail="That PDF has no pages.")

    rotation_map: dict[int, int] = {}
    if rotations.strip():
        try:
            raw = json.loads(rotations)
            if not isinstance(raw, dict):
                raise ValueError
            for key, value in raw.items():
                rotation_map[int(key)] = int(value) % 360
        except Exception:  # noqa: BLE001
            raise HTTPException(status_code=400, detail="The page rotation list is not valid.") from None

    order = list(range(1, total + 1))
    if pages.strip():
        order = []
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

    source_bytes = data
    if pages.strip() or rotation_map:
        writer = PdfWriter()
        for number in order:
            page = reader.pages[number - 1]
            degrees = rotation_map.get(number, 0)
            if degrees:
                page.rotate(degrees)
            writer.add_page(page)
        buffer = io.BytesIO()
        writer.write(buffer)
        source_bytes = buffer.getvalue()

    stem = filename.rsplit(".", 1)[0] or "document"
    docx: bytes | None = None

    def rasterize_rotated(pdf_bytes: bytes) -> bytes:
        """Replace rotated pages with a picture of the rotated page.

        pdf2docx skips pages whose text runs vertically (any /Rotate value), so
        rotated pages are rendered upright with PyMuPDF and inserted as a page
        image. Other pages stay untouched and keep editable text.
        """
        import fitz  # PyMuPDF, installed with pdf2docx

        source = fitz.open(stream=pdf_bytes, filetype="pdf")
        output = fitz.open()
        try:
            for index, number in enumerate(order):
                if rotation_map.get(number, 0) % 360 == 0:
                    output.insert_pdf(source, from_page=index, to_page=index)
                    continue
                page = source.load_page(index)
                longest = max(page.rect.width, page.rect.height, 1)
                zoom = min(150 / 72, 4000 / longest)
                pixmap = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
                new_page = output.new_page(width=pixmap.width / zoom, height=pixmap.height / zoom)
                new_page.insert_image(new_page.rect, stream=pixmap.tobytes("png"))
            return output.tobytes()
        finally:
            output.close()
            source.close()

    # 1) pdf2docx builds a real .docx and keeps the page layout.
    try:
        from pdf2docx import Converter  # type: ignore
    except ImportError:
        Converter = None  # type: ignore[assignment]

    if Converter is not None:
        docx_input = source_bytes
        if any(rotation_map.get(number, 0) % 360 for number in order):
            try:
                docx_input = rasterize_rotated(source_bytes)
            except Exception:  # noqa: BLE001 - fall back to the rotated PDF as-is
                docx_input = source_bytes
        with tempfile.TemporaryDirectory() as tmp:
            pdf_path = os.path.join(tmp, "input.pdf")
            docx_path = os.path.join(tmp, "output.docx")
            with open(pdf_path, "wb") as handle:
                handle.write(docx_input)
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
            if os.path.exists(docx_path):
                with open(docx_path, "rb") as handle:
                    docx = handle.read()

    # 2) LibreOffice fallback (needs `soffice` or `libreoffice` on PATH).
    if docx is None:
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

    if docx is None:
        raise HTTPException(
            status_code=501,
            detail="No PDF to Word converter is installed on the server. Install pdf2docx or LibreOffice.",
        )

    release_upload(stored_token)
    return Response(
        content=docx,
        media_type=DOCX_TYPE,
        headers={"Content-Disposition": f'attachment; filename="{stem}.docx"'},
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
