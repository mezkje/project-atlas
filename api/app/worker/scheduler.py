"""Background news ingestion scheduler."""

import logging

from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger

from app.config import get_settings
from app.database import AsyncSessionLocal
from app.services.news_service import IngestService

logger = logging.getLogger(__name__)

_scheduler: AsyncIOScheduler | None = None


async def run_ingest_job() -> None:
    """Single ingestion run. Called by APScheduler."""
    async with AsyncSessionLocal() as session:
        service = IngestService(session)
        try:
            stats = await service.run()
            logger.info("Scheduled ingest: %s", stats)
        except Exception:
            logger.exception("Scheduled ingest failed")
            await session.rollback()


def start_scheduler() -> AsyncIOScheduler:
    """Start interval-based news fetch worker."""
    global _scheduler
    settings = get_settings()

    scheduler = AsyncIOScheduler()
    scheduler.add_job(
        run_ingest_job,
        trigger=IntervalTrigger(minutes=settings.news_fetch_interval_minutes),
        id="news_ingest",
        replace_existing=True,
        max_instances=1,
        coalesce=True,
    )
    scheduler.start()
    _scheduler = scheduler
    logger.info(
        "News ingest scheduler started (every %d minutes)",
        settings.news_fetch_interval_minutes,
    )
    return scheduler


def stop_scheduler() -> None:
    global _scheduler
    if _scheduler:
        _scheduler.shutdown(wait=False)
        _scheduler = None
        logger.info("News ingest scheduler stopped")
