from pydantic import BaseModel, Field
from typing import Optional

class TextAnonymizationRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000, description="Text to anonymize")

class CSVAnonymizationRequest(BaseModel):
    csv_content: str = Field(..., min_length=1, description="CSV content to anonymize")

class DetectionRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000, description="Text to detect PII")
