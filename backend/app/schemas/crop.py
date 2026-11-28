from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field


class FarmerCropCreate(BaseModel):
    crop_name: str = Field(..., min_length=1, max_length=80)
    sowing_date: Optional[date] = None
    sowing_period: Optional[str] = None  # "early" | "mid" | "late"
    sowing_month: Optional[int] = Field(default=None, ge=1, le=12)
    sowing_year: Optional[int] = Field(default=None, ge=2020, le=2035)
    stage_offset_days: int = 0
    land_area: float = Field(..., gt=0)
    land_unit: Optional[str] = "Acres"
    soil_type: Optional[str] = None
    irrigation_source: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None


class FarmerCropUpdate(BaseModel):
    crop_name: Optional[str] = Field(default=None, min_length=1, max_length=80)
    sowing_date: Optional[date] = None
    land_area: Optional[float] = Field(default=None, gt=0)
    land_unit: Optional[str] = None


class FarmerCropResponse(BaseModel):
    id: int
    farmer_id: int
    farm_id: Optional[int] = None
    crop_name: str
    sowing_date: Optional[date] = None
    stage_offset_days: int
    land_area: float
    land_unit: Optional[str] = "Acres"
    soil_type: Optional[str] = None
    irrigation_source: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    created_at: Optional[datetime] = None

    # Computed DAS & stage analytics
    days_after_sowing: int = 1
    stage_name: str = "Vegetative"
    total_duration_days: int = 120
    progress_pct: int = 10

    class Config:
        from_attributes = True


class SoilDetectionResponse(BaseModel):
    soil_type: str
    sand_pct: Optional[float] = None
    silt_pct: Optional[float] = None
    clay_pct: Optional[float] = None
    ph: Optional[float] = None
    resolution_m: int = 250
    source: str = "soilgrids_v2"
