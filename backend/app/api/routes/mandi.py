from typing import Optional

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.farm import Farm
from app.models.farmer_profile import FarmerProfile
from app.models.user import User
from app.modules.mandi.data import COMMODITY_PROFILES, STATE_MANDIS
from app.modules.mandi.schemas import MandiIntelligenceResponse, MandiMetaResponse
from app.modules.mandi.service import get_mandi_intelligence

router = APIRouter()


@router.get("/meta", response_model=MandiMetaResponse)
def get_mandi_meta(current_user: User = Depends(get_current_user)):
    return MandiMetaResponse(
        commodities=list(COMMODITY_PROFILES.keys()),
        states=list(STATE_MANDIS.keys()),
    )


@router.get("/prices", response_model=MandiIntelligenceResponse)
async def get_mandi_prices(
    commodity: Optional[str] = None,
    state: Optional[str] = None,
    district: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user.id).first()
    farm = db.query(Farm).filter(Farm.user_id == current_user.id).first()

    resolved_commodity = commodity or (farm.crop if farm and farm.crop else "Wheat")
    resolved_state = state or (profile.state if profile and profile.state else "Punjab")
    resolved_district = district if district is not None else (profile.district if profile else None)

    return await get_mandi_intelligence(
        commodity=resolved_commodity,
        state=resolved_state,
        district=resolved_district,
    )
