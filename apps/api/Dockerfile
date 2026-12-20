FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_PROJECT_ENVIRONMENT=/app/.venv

# Install system libraries needed by Pillow / curl for healthchecks
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    libjpeg62-turbo \
    zlib1g \
    && rm -rf /var/lib/apt/lists/*

# Install Python workspace dependencies first for better layer caching
COPY pyproject.toml uv.lock ./
COPY apps/api/pyproject.toml ./apps/api/pyproject.toml
RUN uv sync --frozen --no-dev --no-install-project

# Copy API source and migrations
COPY apps/api ./apps/api
RUN uv sync --frozen --no-dev

ENV PATH="/app/.venv/bin:$PATH"

WORKDIR /app/apps/api

RUN mkdir -p /tmp/daycache

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
