from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import (
    auth,
    users,
    farms,
    crops,
    crop_insights,
    weather,
    farm_advisor,
    disease_detection,
    irrigation,
    schemes,
    fertilizer,
    mandi,
)
from app.core.config import settings
from app.db.database import Base
from app.db.session import engine
from app.services.farm_advisor_service import farm_advisor_service
from app.core.crypto import check_configured

from sqlalchemy import inspect, text

# Create tables
Base.metadata.create_all(bind=engine)

# Safely ensure newly added columns exist on existing SQLite tables
def _ensure_sqlite_columns():
    if "sqlite" not in str(engine.url):
        return
    inspector = inspect(engine)
    if "farms" in inspector.get_table_names():
        cols = {c["name"] for c in inspector.get_columns("farms")}
        with engine.begin() as conn:
            if "last_irrigation_date" not in cols:
                conn.execute(text("ALTER TABLE farms ADD COLUMN last_irrigation_date DATE"))
            if "sowing_date" not in cols:
                conn.execute(text("ALTER TABLE farms ADD COLUMN sowing_date DATE"))

_ensure_sqlite_columns()

@asynccontextmanager
async def lifespan(app: FastAPI):
    check_configured()  # logs an ERROR if CHAT_ENCRYPTION_KEY is missing/invalid
    if settings.LLM_PRELOAD:
        farm_advisor_service.warmup()
    yield


app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(users.router, prefix=f"{settings.API_V1_STR}/users", tags=["users"])
app.include_router(farms.router, prefix=f"{settings.API_V1_STR}/farms", tags=["farms"])
app.include_router(crops.router, prefix=f"{settings.API_V1_STR}/crops", tags=["crops"])
app.include_router(crops.router, prefix="/api/crops", tags=["crops"], include_in_schema=False)
app.include_router(crop_insights.router, prefix=f"{settings.API_V1_STR}/crop-insights", tags=["crop-insights"])
app.include_router(weather.router, prefix=f"{settings.API_V1_STR}/weather", tags=["weather"])
app.include_router(irrigation.router, prefix=f"{settings.API_V1_STR}/irrigation", tags=["irrigation"])
app.include_router(farm_advisor.router, prefix=f"{settings.API_V1_STR}/farm-advisor", tags=["farm-advisor"])
app.include_router(disease_detection.router, prefix=f"{settings.API_V1_STR}/disease-detection", tags=["disease-detection"])
app.include_router(schemes.router, prefix=f"{settings.API_V1_STR}/schemes", tags=["schemes"])
app.include_router(fertilizer.router, prefix=f"{settings.API_V1_STR}/fertilizer", tags=["fertilizer"])
app.include_router(mandi.router, prefix=f"{settings.API_V1_STR}/mandi", tags=["mandi"])
@app.get("/")
def root():
    return {"message": "Welcome to KisanAI API"}
