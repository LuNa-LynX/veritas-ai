# Veritas AI

Multimodal Fake News and Credibility Analysis. This repository is the initial application scaffold.

## Current status

- React + Vite frontend
- FastAPI backend
- Health endpoint
- News headline/article and image upload form
- Server-side input validation (JPG, PNG, WEBP; 8 MB maximum)
- **ML inference is not implemented yet.** The API intentionally does not invent scores.

## Requirements

- Python 3.10 or newer (Python 3.11 recommended)
- Node.js 20 or newer
- npm

## Run locally

### 1. Backend

Open a terminal:

```bash
cd backend
python -m venv .venv
```

Activate the environment:

Windows PowerShell:
```powershell
.venv\Scripts\Activate.ps1
```

macOS/Linux:
```bash
source .venv/bin/activate
```

Install and run:
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs  
Health check: http://localhost:8000/api/health

### 2. Frontend

Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

If the API is hosted at another address, create `frontend/.env`:
```env
VITE_API_URL=https://your-api-domain
```
Restart the Vite server after changing environment variables.

## Next ML milestones

1. Inspect and select a Fakeddit subset; document label mapping and dataset license.
2. Establish a text-only baseline and evaluate with precision, recall, F1 and confusion matrix.
3. Add a pretrained vision encoder and image preprocessing.
4. Add CLIP image-text similarity as a separate consistency signal.
5. Train and validate a fusion model using a held-out split.
6. Add calibration, explainability and model limitations to the result UI.

## Important

A low image-text similarity score means the image may be contextually inconsistent with the text. It does not prove that the image is fake or that the article is false. Model scores must be evaluated on held-out data before being presented as reliable.
