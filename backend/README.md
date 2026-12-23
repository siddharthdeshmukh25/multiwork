# MultiWork backend (optional)

The website does most of its PDF work in the browser, so it runs without this
service. This backend exists for the jobs that need a real server — PDF to Word
(`pdf2docx` / LibreOffice), compression, password encryption/decryption, merging
many large files and OCR. It stays stateless: uploads are handled in memory,
temporary files (only PDF to Word needs them) live in a private folder that is
deleted right after the response, and nothing is logged.

## Run it

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

Open <http://127.0.0.1:8000/docs> for the interactive API reference.

## Endpoints

| Method | Path                  | Body                                    | Returns                  |
| ------ | --------------------- | --------------------------------------- | ------------------------ |
| GET    | `/health`             | —                                       | `{"status":"ok"}`        |
| POST   | `/api/pdf-upload`     | `file`                                  | `{token, pages, name}`   |
| POST   | `/api/pdf-to-word`    | `token` or `file`, `pages`, `rotations` | editable `.docx`         |
| POST   | `/api/merge`          | `files[]` (2+ PDFs)                     | merged PDF               |
| POST   | `/api/compress`       | `file`                                  | compressed PDF           |
| POST   | `/api/protect`        | `file`, `password`                      | encrypted PDF            |
| POST   | `/api/unlock`         | `file`, `password`                      | decrypted PDF            |
| POST   | `/api/pdf-to-images`  | `file`, `dpi`, `fmt`                    | first page as image      |

- PDF to Word flow on the site: the picked PDF goes to `/api/pdf-upload`
  first (the site shows a gray upload bar). The upload is kept in RAM for 15
  minutes and is deleted right after a successful conversion. If this call
  fails the site shows an "under maintenance" card and does not open the editor.
- `/api/pdf-to-word` uses **pdf2docx** first (layout kept, real `.docx`). If
  pdf2docx is missing it falls back to **LibreOffice** (`soffice --headless`).
  `pages` selects pages in the order you send them, for example `1,3-5`.
  `rotations` is a JSON map like `{"2":90}` (clockwise degrees). pdf2docx
  skips rotated text, so rotated pages are rendered upright and placed in the
  `.docx` as a picture of that page; other pages keep editable text.
- The PDF to Word button on the site switches to this server when
  `NEXT_PUBLIC_PDF_API_URL` is set. Without it, the site converts in the browser
  to `.doc` (no upload).
- `/api/pdf-to-images` needs the optional `pymupdf` dependency.

## Deploying on Hostinger

### Option A — Hostinger VPS (Ubuntu, SSH)

```bash
sudo apt update
sudo apt install -y python3 python3-venv python3-pip libreoffice
git clone https://github.com/siddharthdeshmukh25/multiwork.git
cd multiwork/backend
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
ALLOWED_ORIGINS="https://www.multiwork.in,http://localhost:3000" \
  uvicorn main:app --host 0.0.0.0 --port 8000
```

Keep it running with systemd (create `/etc/systemd/system/multiwork-api.service`
with `ExecStart=/opt/multiwork/backend/.venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000`,
`WorkingDirectory=/opt/multiwork/backend`, `Environment=ALLOWED_ORIGINS=https://www.multiwork.in`),
then `sudo systemctl enable --now multiwork-api`. Put Nginx in front with a
subdomain such as `pdf-api.multiwork.in` and a free Let's Encrypt certificate
(`sudo certbot --nginx -d pdf-api.multiwork.in`), and allow port 80/443 in the
Hostinger firewall.

### Option B — Hostinger shared hosting (hPanel Python app, Passenger)

1. hPanel → **Website** → **Advanced** → **Python** (or **Web Apps**) → create a
   Python 3.11 application.
2. Application root: the `backend` folder of this repo. Startup file:
   `passenger_wsgi.py` (already included; it wraps FastAPI with `a2wsgi`).
3. Open the virtual environment terminal hPanel shows and run
   `pip install -r requirements.txt` (the `pdf2docx` wheel needs Python 3.9+).
4. Set the environment variable `ALLOWED_ORIGINS=https://www.multiwork.in`.
5. Restart the app. Test `https://your-subdomain/health` → `{"status":"ok"}`.

Shared hosting may block LibreOffice; pdf2docx runs as pure Python and is
enough for PDF to Word.

## Connect the site

Set this in the frontend environment (Vercel → Settings → Environment
Variables, or `.env` locally) and redeploy:

```
NEXT_PUBLIC_PDF_API_URL=https://pdf-api.multiwork.in
```

`next.config.mjs` automatically adds that origin to the `connect-src` security
policy. Then open PDF to Word on the site: the editor shows the chosen pages and
"Convert N pages to Word" downloads a real `.docx` from the server.

## Notes

- `MAX_UPLOAD_MB` (default `80`) caps a single upload.
- `UPLOAD_TTL_SECONDS` (default `900`) sets how long a PDF-to-Word upload
  waits in memory before it expires; at most 24 uploads are kept at once.
- If the server runs several workers, keep it at one worker (or add sticky
  sessions), because upload tokens live in that worker's memory.
- `ALLOWED_ORIGINS` is a comma-separated list; default is `*` for local testing.
- No database is used on purpose: storing other people's documents creates a
  retention and deletion obligation that a converter does not need.
