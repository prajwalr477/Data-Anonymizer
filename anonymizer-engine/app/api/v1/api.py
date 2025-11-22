from fastapi import APIRouter
from app.api.v1.endpoints import anonymize, detect

api_router = APIRouter()

api_router.include_router(anonymize.router, prefix="/anonymize", tags=["anonymization"])
api_router.include_router(detect.router, prefix="/detect", tags=["detection"])
