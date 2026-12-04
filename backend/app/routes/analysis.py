from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError
from io import BytesIO

router = APIRouter(tags=["analysis"])

MAX_IMAGE_BYTES = 8 * 1024 * 1024
ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}

@router.post("/analyze")
async def analyze_news(
    headline: str = Form(...),
    article: str = Form(...),
    image: UploadFile = File(...),
):
    headline = headline.strip()
    article = article.strip()

    if not headline or not article:
        raise HTTPException(status_code=422, detail="Headline and article are required.")

    if image.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Upload a JPG, PNG, or WEBP image.")

    content = await image.read()
    if len(content) > MAX_IMAGE_BYTES:
        raise HTTPException(status_code=413, detail="Image must be 8 MB or smaller.")

    try:
        with Image.open(BytesIO(content)) as img:
            img.verify()
    except (UnidentifiedImageError, OSError):
        raise HTTPException(status_code=400, detail="The uploaded file is not a valid image.")

    # Model inference will be connected in the ML phase.
    # Do not return fabricated credibility scores.
    return {
        "status": "received",
        "message": "Input validation succeeded. Model inference is not connected yet.",
        "headline": headline,
        "image_filename": image.filename,
        "inference_ready": False,
    }
