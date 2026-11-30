from typing import List, Optional
from pydantic import BaseModel, Field


class MandiPriceEntry(BaseModel):
    market: str
    district: str
    state: str
    commodity: str
    variety: str
    min_price: float
    max_price: float
    modal_price: float
    unit: str = "₹/Quintal"
    arrival_date: str
    is_local: bool = False
    diff_from_avg: float = 0.0
    diff_pct: float = 0.0


class PricePoint(BaseModel):
    date: str
    modal_price: float
    min_price: float
    max_price: float
    is_forecast: bool = False


class PriceSummary(BaseModel):
    modal_price: float
    min_price: float
    max_price: float
    avg_market_price: float
    daily_change_inr: float = 0.0
    daily_change_pct: float = 0.0
    seven_day_change_pct: float
    trend_direction: str = Field(pattern="^(up|down|stable)$")
    primary_market: str
    variety: str = "FAQ"
    unit: str = "₹/Quintal"


class SellRecommendation(BaseModel):
    action: str = Field(pattern="^(sell_now|hold|monitor)$")
    title: str
    reason: str
    best_market: str
    best_market_price: float
    expected_change_pct: float
    confidence: float


class MandiMetaResponse(BaseModel):
    commodities: List[str]
    states: List[str]


class MandiIntelligenceResponse(BaseModel):
    commodity: str
    state: str
    district: Optional[str] = None
    source: str = Field(pattern="^(agmarknet_live|curated_agmarknet)$")
    last_updated: str
    msp_per_quintal: Optional[float] = None
    summary: PriceSummary
    nearby_mandis: List[MandiPriceEntry]
    price_series: List[PricePoint]
    recommendation: SellRecommendation
    available_commodities: List[str]
    available_states: List[str]
    disclaimer: str
