"""AlphaSignal Intelligence Engine — API entry point (Sprint 2: News Foundation)."""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database import AsyncSessionLocal
from app.routers import health, news
from app.services.news_service import IngestService
from app.worker.scheduler import start_scheduler, stop_scheduler

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s [%(name)s] %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = get_settings()

    if settings.news_fetch_on_startup:
        logger.info("Running initial news ingest on startup")
        async with AsyncSessionLocal() as session:
            try:
                stats = await IngestService(session).run()
                logger.info("Startup ingest: %s", stats)
            except Exception:
                logger.exception("Startup ingest failed")
                await session.rollback()

    start_scheduler()
    yield
    stop_scheduler()


def create_app() -> FastAPI:
    settings = get_settings()

    app = FastAPI(
        title="AlphaSignal Intelligence Engine",
        description="News ingestion API — Sprint 2 foundation",
        version="0.1.0",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health.router)
    app.include_router(news.router)

    return app


app = create_app()
