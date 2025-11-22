from pydantic import BaseModel
from typing import List, Dict, Any

class PIIEntity(BaseModel):
    type: str
    value: str
    start: int
    end: int

class AnonymizationResponse(BaseModel):
    anonymized_text: str
    entities: List[Dict[str, Any]]
    total_count: int

class CSVAnonymizationResponse(BaseModel):
    anonymized_csv: str
    entities: List[Dict[str, Any]]
    total_count: int

class DetectionResponse(BaseModel):
    entities: List[Dict[str, Any]]
    total_count: int
