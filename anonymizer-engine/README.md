# Privacy Guard - Anonymization Engine

Python FastAPI engine for PII detection and anonymization.

## Setup

```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate # Mac/Linux
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

## Run

```bash
python -m uvicorn app.main:app --reload --port 8000
```

Access: http://localhost:8000/docs
