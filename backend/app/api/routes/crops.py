from datetime import date
from typing import List

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.farm import Farm
from app.models.farmer_crop import FarmerCrop
from app.models.user import User
from app.modules.crop_insights.stage_utils import (
    compute_crop_progress,
    resolve_sowing_date_and_offset,
)
from app.schemas.crop import (
    FarmerCropCreate,
    FarmerCropResponse,
    FarmerCropUpdate,
    SoilDetectionResponse,
)
from app.services.soil_service import detect_soil_from_coordinates

router = APIRouter()


def _serialize_crop(crop: FarmerCrop) -> FarmerCropResponse:
    das, stage_name, _, total_days, progress_pct = compute_crop_progress(
        crop.crop_name,
        sowing_date=crop.sowing_date,
        stage_offset_days=crop.stage_offset_days or 0,
    )
    return FarmerCropResponse(
        id=crop.id,
        farmer_id=crop.farmer_id,
        farm_id=crop.farm_id,
        crop_name=crop.crop_name,
        sowing_date=crop.sowing_date,
        stage_offset_days=crop.stage_offset_days or 0,
        land_area=crop.land_area,
        land_unit=crop.land_unit or "Acres",
        soil_type=crop.soil_type,
        irrigation_source=crop.irrigation_source,
        latitude=crop.latitude,
        longitude=crop.longitude,
        created_at=crop.created_at,
        days_after_sowing=das,
        stage_name=stage_name,
        total_duration_days=total_days,
        progress_pct=progress_pct,
    )


def _sync_legacy_farms_to_crops(db: Session, user_id: int) -> None:
    """Backfill farmer_crops from existing farms rows if a user onboarded before farmer_crops existed."""
    existing_crops = db.query(FarmerCrop).filter(FarmerCrop.farmer_id == user_id).all()
    linked_farm_ids = {c.farm_id for c in existing_crops if c.farm_id is not None}
    farms = db.query(Farm).filter(Farm.user_id == user_id).all()

    added = False
    for farm in farms:
        if farm.id in linked_farm_ids:
            continue
        # Also guard against duplicates created without farm_id matching same crop name
        if any(c.crop_name.lower() == (farm.crop or "").lower() for c in existing_crops) and not existing_crops:
            continue
        resolved_date, resolved_offset = resolve_sowing_date_and_offset(
            sowing_date=farm.sowing_date,
            legacy_stage=farm.stage,
        )
        new_crop = FarmerCrop(
            farmer_id=user_id,
            farm_id=farm.id,
            crop_name=farm.crop or "Wheat",
            sowing_date=resolved_date,
            stage_offset_days=resolved_offset,
            land_area=float(farm.land_size or 1.0),
            land_unit="Acres",
            soil_type=farm.soil_type,
            latitude=farm.latitude,
            longitude=farm.longitude,
        )
        db.add(new_crop)
        added = True

    if added:
        db.commit()


@router.get("/soil-from-location", response_model=SoilDetectionResponse)
def get_soil_from_location(
    lat: float = Query(..., ge=-90.0, le=90.0),
    lon: float = Query(..., ge=-180.0, le=180.0),
    current_user: User = Depends(get_current_user),
):
    """Auto-detect soil texture class & properties from coordinates via SoilGrids REST API."""
    del current_user
    return detect_soil_from_coordinates(lat, lon)


@router.get("", response_model=List[FarmerCropResponse])
@router.get("/", response_model=List[FarmerCropResponse], include_in_schema=False)
def list_farmer_crops(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """List all crops belonging to the authenticated farmer, ordered oldest first (primary signup crop first)."""
    _sync_legacy_farms_to_crops(db, current_user.id)
    crops = (
        db.query(FarmerCrop)
        .filter(FarmerCrop.farmer_id == current_user.id)
        .order_by(FarmerCrop.id.asc())
        .all()
    )
    return [_serialize_crop(c) for c in crops]


@router.post("", response_model=FarmerCropResponse)
@router.post("/", response_model=FarmerCropResponse, include_in_schema=False)
def create_farmer_crop(
    payload: FarmerCropCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Create a new crop tab for the farmer and sync a corresponding Farm record for Advisor/Weather compatibility."""
    resolved_date, resolved_offset = resolve_sowing_date_and_offset(
        sowing_date=payload.sowing_date,
        sowing_period=payload.sowing_period,
        sowing_month=payload.sowing_month,
        sowing_year=payload.sowing_year,
        stage_offset_days=payload.stage_offset_days,
    )

    # Inherit location / soil defaults from existing farmer farm or SoilGrids if omitted
    existing_farm = db.query(Farm).filter(Farm.user_id == current_user.id).first()
    lat = payload.latitude if payload.latitude is not None else (existing_farm.latitude if existing_farm else None)
    lon = payload.longitude if payload.longitude is not None else (existing_farm.longitude if existing_farm else None)
    soil = payload.soil_type
    if (not soil or soil.strip().lower() == "unknown") and lat is not None and lon is not None:
        soil = detect_soil_from_coordinates(lat, lon)["soil_type"]
    if not soil:
        soil = existing_farm.soil_type if existing_farm else "Loamy"

    # Standardize land area to Acres for Farm compatibility
    land_acres = float(payload.land_area)
    unit = (payload.land_unit or "Acres").strip().lower()
    if unit == "hectare":
        land_acres = round(land_acres * 2.47105, 2)
    elif unit == "bigha":
        land_acres = round(land_acres * 0.625, 2)
    elif unit == "kanal":
        land_acres = round(land_acres * 0.125, 2)

    _, _, short_stage, _, _ = compute_crop_progress(
        payload.crop_name, sowing_date=resolved_date, stage_offset_days=resolved_offset
    )

    linked_farm = Farm(
        user_id=current_user.id,
        crop=payload.crop_name.strip(),
        stage=short_stage,
        cycle_time="med",
        land_size=land_acres,
        soil_type=soil,
        sowing_date=resolved_date,
        latitude=lat,
        longitude=lon,
    )
    db.add(linked_farm)
    db.flush()

    db_crop = FarmerCrop(
        farmer_id=current_user.id,
        farm_id=linked_farm.id,
        crop_name=payload.crop_name.strip(),
        sowing_date=resolved_date,
        stage_offset_days=resolved_offset,
        land_area=land_acres,
        land_unit=payload.land_unit or "Acres",
        soil_type=soil,
        irrigation_source=payload.irrigation_source,
        latitude=lat,
        longitude=lon,
    )
    db.add(db_crop)
    db.commit()
    db.refresh(db_crop)
    return _serialize_crop(db_crop)


@router.put("/{crop_id}", response_model=FarmerCropResponse)
@router.put("/{crop_id}/", response_model=FarmerCropResponse, include_in_schema=False)
def update_farmer_crop(
    crop_id: int,
    payload: FarmerCropUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    crop = (
        db.query(FarmerCrop)
        .filter(FarmerCrop.id == crop_id, FarmerCrop.farmer_id == current_user.id)
        .first()
    )
    if not crop:
        raise HTTPException(status_code=404, detail="Crop not found")

    if payload.crop_name is not None:
        crop.crop_name = payload.crop_name.strip()

    if payload.sowing_date is not None:
        crop.sowing_date = min(payload.sowing_date, date.today())
        crop.stage_offset_days = 0

    if payload.land_area is not None:
        land_acres = float(payload.land_area)
        unit = (payload.land_unit or crop.land_unit or "Acres").strip().lower()
        if unit == "hectare":
            land_acres = round(land_acres * 2.47105, 2)
        elif unit == "bigha":
            land_acres = round(land_acres * 0.625, 2)
        elif unit == "kanal":
            land_acres = round(land_acres * 0.125, 2)
        crop.land_area = land_acres
        if payload.land_unit is not None:
            crop.land_unit = payload.land_unit

    if (not crop.soil_type or crop.soil_type.strip().lower() == "unknown") and crop.latitude is not None and crop.longitude is not None:
        crop.soil_type = detect_soil_from_coordinates(crop.latitude, crop.longitude)["soil_type"]

    _, _, short_stage, _, _ = compute_crop_progress(
        crop.crop_name, sowing_date=crop.sowing_date, stage_offset_days=crop.stage_offset_days or 0
    )

    if crop.farm_id:
        linked_farm = db.query(Farm).filter(Farm.id == crop.farm_id, Farm.user_id == current_user.id).first()
        if linked_farm:
            linked_farm.crop = crop.crop_name
            linked_farm.sowing_date = crop.sowing_date
            linked_farm.stage = short_stage
            linked_farm.land_size = crop.land_area
            if crop.soil_type:
                linked_farm.soil_type = crop.soil_type

    db.commit()
    db.refresh(crop)
    return _serialize_crop(crop)


@router.delete("/{crop_id}")
def delete_farmer_crop(
    crop_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    crop = (
        db.query(FarmerCrop)
        .filter(FarmerCrop.id == crop_id, FarmerCrop.farmer_id == current_user.id)
        .first()
    )
    if not crop:
        raise HTTPException(status_code=404, detail="Crop not found")
    farm_id = crop.farm_id
    db.delete(crop)
    if farm_id:
        linked_farm = db.query(Farm).filter(Farm.id == farm_id, Farm.user_id == current_user.id).first()
        if linked_farm:
            db.delete(linked_farm)
    db.commit()
    return {"deleted": crop_id}
