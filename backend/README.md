# Privacy Guard Backend

## Installation

```bash
npm install
cp .env.example .env
```

## Configuration

Edit `.env` file:
- For **MongoDB Compass (Local)**: Use `mongodb://localhost:27017/privacy_guard`
- For **MongoDB Atlas (Cloud)**: Use your connection string

## Running

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Endpoints

- POST `/api/anonymize/text` - Anonymize text
- POST `/api/anonymize/file` - Anonymize file
- POST `/api/anonymize/detect` - Detect PII
- GET `/api/logs` - Get logs
- GET `/api/stats/stats` - Get statistics
