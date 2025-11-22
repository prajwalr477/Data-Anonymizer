from fastapi import APIRouter, HTTPException
from app.models.request import DetectionRequest
from app.models.response import DetectionResponse
from app.services.pii_detector import pii_detector

router = APIRouter()

@router.post("", response_model=DetectionResponse)
async def detect_pii(request: DetectionRequest):
    """Detect PII in text without anonymization"""
    try:
        entities = pii_detector.detect(request.text)
        
        unique_entities = []
        seen = set()
        for entity in entities:
            key = f"{entity['type']}:{entity['value']}"
            if key not in seen:
                seen.add(key)
                unique_entities.append({
                    'type': entity['type'],
                    'label': entity['label'],
                    'value': entity['value']
                })
        
        return {
            'entities': unique_entities,
            'total_count': len(unique_entities)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
