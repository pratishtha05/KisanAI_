from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.farm import Farm
from app.models.farmer_crop import FarmerCrop
from app.modules.crop_insights.stage_utils import resolve_sowing_date_and_offset
from app.schemas.farm import FarmCreate, FarmResponse
from app.services.soil_service import detect_soil_from_coordinates
from app.models.user import User
from app.api.deps import get_current_user
from typing import List

router = APIRouter()

@router.post("/", response_model=FarmResponse)
def create_farm(farm: FarmCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    farm_data = farm.dict()
    if (not farm_data.get("soil_type") or str(farm_data["soil_type"]).strip().lower() == "unknown") and farm_data.get("latitude") is not None and farm_data.get("longitude") is not None:
        farm_data["soil_type"] = detect_soil_from_coordinates(farm_data["latitude"], farm_data["longitude"])["soil_type"]

    db_farm = Farm(**farm_data, user_id=current_user.id)
    db.add(db_farm)
    db.flush()

    resolved_date, resolved_offset = resolve_sowing_date_and_offset(
        sowing_date=db_farm.sowing_date,
        legacy_stage=db_farm.stage,
    )
    db_crop = FarmerCrop(
        farmer_id=current_user.id,
        farm_id=db_farm.id,
        crop_name=db_farm.crop,
        sowing_date=resolved_date,
        stage_offset_days=resolved_offset,
        land_area=float(db_farm.land_size or 1.0),
        land_unit="Acres",
        soil_type=db_farm.soil_type,
        latitude=db_farm.latitude,
        longitude=db_farm.longitude,
    )
    db.add(db_crop)
    db.commit()
    db.refresh(db_farm)
    return db_farm

@router.get("/", response_model=List[FarmResponse])
def get_farms(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Farm).filter(Farm.user_id == current_user.id).all()

@router.put("/{farm_id}", response_model=FarmResponse)
def update_farm(farm_id: int, farm_update: FarmCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_farm = db.query(Farm).filter(Farm.id == farm_id, Farm.user_id == current_user.id).first()
    if not db_farm:
        raise HTTPException(status_code=404, detail="Farm not found")
    
    for key, value in farm_update.dict(exclude_unset=True).items():
        setattr(db_farm, key, value)

    linked_crop = (
        db.query(FarmerCrop)
        .filter(FarmerCrop.farm_id == db_farm.id, FarmerCrop.farmer_id == current_user.id)
        .first()
    )
    if linked_crop:
        linked_crop.crop_name = db_farm.crop
        linked_crop.land_area = float(db_farm.land_size or linked_crop.land_area)
        linked_crop.soil_type = db_farm.soil_type
        if db_farm.sowing_date is not None:
            linked_crop.sowing_date = db_farm.sowing_date

    db.commit()
    db.refresh(db_farm)
    return db_farm
