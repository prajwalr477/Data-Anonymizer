from fastapi import APIRouter, HTTPException
from app.models.request import TextAnonymizationRequest, CSVAnonymizationRequest
from app.models.response import AnonymizationResponse, CSVAnonymizationResponse
from app.services.text_anonymizer import text_anonymizer
from app.services.csv_anonymizer import csv_anonymizer

router = APIRouter()

@router.post("/text", response_model=AnonymizationResponse)
async def anonymize_text(request: TextAnonymizationRequest):
    """Anonymize plain text"""
    try:
        result = text_anonymizer.anonymize(request.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/csv", response_model=CSVAnonymizationResponse)
async def anonymize_csv(request: CSVAnonymizationRequest):
    """Anonymize CSV content"""
    try:
        result = csv_anonymizer.anonymize(request.csv_content)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
