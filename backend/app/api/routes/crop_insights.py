from typing import Optional

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.farm import Farm
from app.models.farmer_crop import FarmerCrop
from app.models.farmer_profile import FarmerProfile
from app.models.user import User
from app.modules.crop_insights.service import (
    get_applicable_schemes,
    get_fertilizer_plan,
    get_irrigation_plan,
)
from app.modules.weather.service import get_weather_intelligence

router = APIRouter()


def _resolve_active_crop(db: Session, user_id: int, crop_id: Optional[int]) -> Optional[FarmerCrop]:
    if crop_id is not None:
        match = (
            db.query(FarmerCrop)
            .filter(FarmerCrop.id == crop_id, FarmerCrop.farmer_id == user_id)
            .first()
        )
        if match:
            return match
    return (
        db.query(FarmerCrop)
        .filter(FarmerCrop.farmer_id == user_id)
        .order_by(FarmerCrop.id.asc())
        .first()
    )


@router.get("/fertilizer")
async def get_fertilizer_insights(
    crop_id: Optional[int] = None,
    crop_name: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    crop = _resolve_active_crop(db, current_user.id, crop_id)
    farm = db.query(Farm).filter(Farm.user_id == current_user.id).first()

    resolved_name = crop_name or (crop.crop_name if crop else (farm.crop if farm else "Wheat"))
    sowing_date = crop.sowing_date if crop else (farm.sowing_date if farm else None)
    offset = crop.stage_offset_days if crop else 30
    land_area = crop.land_area if crop else (farm.land_size if farm else 2.0)
    land_unit = crop.land_unit if crop else "Acres"
    soil_type = crop.soil_type if crop else (farm.soil_type if farm else None)
    lat = (crop.latitude if crop else None) or (farm.latitude if farm else 28.6139)
    lon = (crop.longitude if crop else None) or (farm.longitude if farm else 77.2090)

    rain_soon = False
    try:
        weather = await get_weather_intelligence(latitude=lat, longitude=lon, crop=resolved_name)
        forecast = weather.get("daily_forecast") or []
        rain_soon = any(
            (d.get("precipitation_mm") or 0) >= 10 or (d.get("precipitation_probability_max_pct") or 0) >= 60
            for d in forecast[:2]
        )
    except Exception:
        rain_soon = False

    return get_fertilizer_plan(
        crop_name=resolved_name,
        sowing_date=sowing_date,
        stage_offset_days=offset,
        land_area=land_area,
        land_unit=land_unit or "Acres",
        soil_type=soil_type,
        rain_soon=rain_soon,
    )


@router.get("/irrigation")
async def get_irrigation_insights(
    crop_id: Optional[int] = None,
    crop_name: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    crop = _resolve_active_crop(db, current_user.id, crop_id)
    farm = db.query(Farm).filter(Farm.user_id == current_user.id).first()

    return await get_irrigation_plan(
        crop_name=crop_name or (crop.crop_name if crop else (farm.crop if farm else "Wheat")),
        sowing_date=crop.sowing_date if crop else (farm.sowing_date if farm else None),
        stage_offset_days=crop.stage_offset_days if crop else 30,
        land_area=crop.land_area if crop else (farm.land_size if farm else 2.0),
        soil_type=crop.soil_type if crop else (farm.soil_type if farm else None),
        irrigation_source=crop.irrigation_source if crop else None,
        latitude=(crop.latitude if crop else None) or (farm.latitude if farm else None),
        longitude=(crop.longitude if crop else None) or (farm.longitude if farm else None),
    )


@router.get("/schemes")
def get_schemes_insights(
    crop_id: Optional[int] = None,
    crop_name: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    crop = _resolve_active_crop(db, current_user.id, crop_id)
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user.id).first()
    farm = db.query(Farm).filter(Farm.user_id == current_user.id).first()

    return get_applicable_schemes(
        crop_name=crop_name or (crop.crop_name if crop else (farm.crop if farm else "Wheat")),
        state=profile.state if profile else None,
        land_area=crop.land_area if crop else (farm.land_size if farm else None),
    )
