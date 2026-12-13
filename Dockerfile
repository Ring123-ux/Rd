FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1 \
    PORT=8080 \
    DOLLFIT_BIND_HOST=0.0.0.0 \
    DATA_DIR=/tmp/dollfit-data \
    DATA_EPHEMERAL=true \
    WORLD_TEST_MODE=false \
    DOLLFIT_COMMUNITY=false \
    DOLLFIT_AI_GENERATION=false \
    DOLLFIT_MEASUREMENT=false

WORKDIR /app
COPY dollfit/requirements-community.txt ./
RUN python -m pip install --no-cache-dir -r requirements-community.txt
COPY dollfit/ .

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=90s --retries=3 \
    CMD python -c "import os,urllib.request; urllib.request.urlopen('http://127.0.0.1:'+os.environ.get('PORT','8080')+'/healthz',timeout=4).read()"
CMD ["python", "-m", "deployment.start"]
