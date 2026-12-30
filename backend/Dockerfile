FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

# Install backend dependencies first for better layer caching.
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

# Application code, plus the model artifacts and dataset the API loads.
COPY backend ./backend
COPY models ./models
COPY data ./data

WORKDIR /app/backend

EXPOSE 8000

# Single Uvicorn worker: fits Render's 512 MB tier, avoids duplicate
# in-process simulator loops / SQLite locks, and respects Render's $PORT.
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
