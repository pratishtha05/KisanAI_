from typing import Any, Dict, List, Optional, Tuple

from app.modules.weather.service import get_weather_intelligence
from .stage_utils import compute_crop_progress, normalize_crop_key


# Crop-specific NPK fertilizer schedules: (day_start, day_end, stage_title, product, dose_kg_per_acre, application_note)
FERTILIZER_SCHEDULES: Dict[str, List[Dict[str, Any]]] = {
    "wheat": [
        {
            "day_start": 1,
            "day_end": 10,
            "stage": "Basal (At Sowing)",
            "product": "DAP (50 kg) + MOP (20 kg)",
            "dose_kg_per_acre": 70.0,
            "nutrients": "P₂O₅ + K₂O + starter N",
            "note": "Drill below seed at sowing along with Zinc Sulphate (10 kg/acre) if soil is zinc-deficient.",
        },
        {
            "day_start": 20,
            "day_end": 30,
            "stage": "Crown Root Initiation (1st Top Dress)",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 45.0,
            "nutrients": "Nitrogen (20.7 kg N/acre)",
            "note": "Apply right after first CRI irrigation when soil is moist; avoid broadcasting before heavy rain.",
        },
        {
            "day_start": 40,
            "day_end": 55,
            "stage": "Tillering (2nd Top Dress)",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 45.0,
            "nutrients": "Nitrogen (20.7 kg N/acre)",
            "note": "Supports healthy tillers and spike formation. Split evenly across the plot.",
        },
        {
            "day_start": 65,
            "day_end": 120,
            "stage": "Booting to Maturity",
            "product": "Foliar NPK 0:0:50 (optional)",
            "dose_kg_per_acre": 2.0,
            "nutrients": "Potassium boost for grain fill",
            "note": "Avoid late heavy Urea after flowering to prevent lodging and aphid buildup.",
        },
    ],
    "rice": [
        {
            "day_start": 1,
            "day_end": 12,
            "stage": "Basal (Transplanting)",
            "product": "DAP (45 kg) + MOP (20 kg) + ZnSO₄",
            "dose_kg_per_acre": 75.0,
            "nutrients": "P + K + Zinc",
            "note": "Incorporate into puddled soil before transplanting; zinc prevents Khaira disease.",
        },
        {
            "day_start": 18,
            "day_end": 30,
            "stage": "Early Tillering",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 35.0,
            "nutrients": "Nitrogen",
            "note": "Drain excess standing water briefly before top-dressing Urea, then re-flood after 24 hrs.",
        },
        {
            "day_start": 42,
            "day_end": 60,
            "stage": "Panicle Initiation",
            "product": "Urea (35 kg) + MOP (10 kg)",
            "dose_kg_per_acre": 45.0,
            "nutrients": "Nitrogen + Potash",
            "note": "Critical for panicle size and filled grain percentage.",
        },
        {
            "day_start": 70,
            "day_end": 120,
            "stage": "Flowering to Ripening",
            "product": "No Basal/Top N Needed",
            "dose_kg_per_acre": 0.0,
            "nutrients": "Maintenance only",
            "note": "Avoid nitrogen during grain filling to prevent neck blast and lodging.",
        },
    ],
    "maize": [
        {
            "day_start": 1,
            "day_end": 10,
            "stage": "Basal (At Sowing)",
            "product": "DAP (50 kg) + MOP (20 kg)",
            "dose_kg_per_acre": 70.0,
            "nutrients": "P + K + Starter N",
            "note": "Place 5 cm to the side and below the seed furrow.",
        },
        {
            "day_start": 22,
            "day_end": 35,
            "stage": "Knee-High Vegetative",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 40.0,
            "nutrients": "Nitrogen",
            "note": "Side-dress near plant rows followed by light irrigation or earthing up.",
        },
        {
            "day_start": 45,
            "day_end": 62,
            "stage": "Pre-Tasseling",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 40.0,
            "nutrients": "Nitrogen",
            "note": "Essential for cob initiation and pollination vigor.",
        },
        {
            "day_start": 70,
            "day_end": 105,
            "stage": "Grain Fill & Maturity",
            "product": "No Additional N Needed",
            "dose_kg_per_acre": 0.0,
            "nutrients": "Complete",
            "note": "Monitor moisture only; all scheduled NPK doses are complete.",
        },
    ],
    "potato": [
        {
            "day_start": 1,
            "day_end": 12,
            "stage": "Basal (Planting)",
            "product": "DAP (65 kg) + MOP (40 kg) + Urea (25 kg)",
            "dose_kg_per_acre": 130.0,
            "nutrients": "High K + P + Basal N",
            "note": "Potato requires high Potash for tuber size and skin quality.",
        },
        {
            "day_start": 25,
            "day_end": 38,
            "stage": "Earthing Up (30 DAS)",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 45.0,
            "nutrients": "Nitrogen",
            "note": "Apply before earthing up ridges and irrigate lightly.",
        },
        {
            "day_start": 50,
            "day_end": 95,
            "stage": "Tuber Bulking & Maturation",
            "product": "NPK 0:0:50 Foliar (if needed)",
            "dose_kg_per_acre": 2.0,
            "nutrients": "Potassium",
            "note": "Stop nitrogen by Day 45 to avoid excessive haulm growth at expense of tubers.",
        },
    ],
    "tomato": [
        {
            "day_start": 1,
            "day_end": 14,
            "stage": "Basal (Transplanting)",
            "product": "DAP (50 kg) + MOP (25 kg)",
            "dose_kg_per_acre": 75.0,
            "nutrients": "P + K + Starter N",
            "note": "Combine with well-rotten FYM/compost in beds.",
        },
        {
            "day_start": 22,
            "day_end": 38,
            "stage": "Vegetative Branching",
            "product": "Urea (25 kg) + Micronutrient Boron/Ca",
            "dose_kg_per_acre": 25.0,
            "nutrients": "Nitrogen + Calcium",
            "note": "Calcium prevents blossom end rot during fruit set.",
        },
        {
            "day_start": 42,
            "day_end": 75,
            "stage": "Flowering & Fruit Set",
            "product": "NPK 19:19:19 / 13:0:45",
            "dose_kg_per_acre": 15.0,
            "nutrients": "Balanced K + N",
            "note": "Apply via drip fertigation or soil drench every 12–15 days.",
        },
        {
            "day_start": 80,
            "day_end": 110,
            "stage": "Ripening & Picking",
            "product": "Potash Foliar (0:0:50)",
            "dose_kg_per_acre": 2.0,
            "nutrients": "Potassium",
            "note": "Improves fruit firmness, color, and shelf life.",
        },
    ],
    "sugarcane": [
        {
            "day_start": 1,
            "day_end": 30,
            "stage": "Basal (At Planting)",
            "product": "SSP (75 kg) + MOP (25 kg)",
            "dose_kg_per_acre": 100.0,
            "nutrients": "Phosphorus + Potash",
            "note": "Apply in furrows at planting; apply Nitrogen splits after emergence.",
        },
        {
            "day_start": 45,
            "day_end": 90,
            "stage": "Tillering (1st Top Dress)",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 65.0,
            "nutrients": "Nitrogen (30 kg N/acre)",
            "note": "Apply during tillering after light hoeing and irrigation.",
        },
        {
            "day_start": 100,
            "day_end": 180,
            "stage": "Grand Growth (2nd Top Dress)",
            "product": "Urea (46% N)",
            "dose_kg_per_acre": 65.0,
            "nutrients": "Nitrogen (30 kg N/acre)",
            "note": "Side-dress before earthing up and monsoon onset.",
        },
        {
            "day_start": 200,
            "day_end": 360,
            "stage": "Ripening & Maturity",
            "product": "No Nitrogen Needed",
            "dose_kg_per_acre": 0.0,
            "nutrients": "Maturity maintenance",
            "note": "Withhold nitrogen 2 months before harvest to maximize sugar recovery.",
        },
    ],
    "apple": [
        {
            "day_start": 1,
            "day_end": 35,
            "stage": "Bud Break & Basal Feed",
            "product": "FYM + NPK Basal Split",
            "dose_kg_per_acre": 50.0,
            "nutrients": "Balanced NPK + Organic",
            "note": "Apply basal phosphorus, potash, and 1st N split around tree basin before bud break.",
        },
        {
            "day_start": 40,
            "day_end": 90,
            "stage": "Blossom & Fruit Set",
            "product": "Calcium Nitrate + Boron Spray",
            "dose_kg_per_acre": 15.0,
            "nutrients": "Calcium + Nitrogen + Boron",
            "note": "Supports fruit set and prevents bitter pit during cell division.",
        },
        {
            "day_start": 95,
            "day_end": 150,
            "stage": "Fruit Development",
            "product": "MOP (Potash Split)",
            "dose_kg_per_acre": 25.0,
            "nutrients": "Potassium",
            "note": "Improves fruit size, firmness, and coloration before maturity.",
        },
        {
            "day_start": 155,
            "day_end": 180,
            "stage": "Pre-Harvest & Ripening",
            "product": "No Ground Fertilizer Needed",
            "dose_kg_per_acre": 0.0,
            "nutrients": "Post-harvest prep later",
            "note": "Pause heavy nitrogen prior to harvest to protect storage quality.",
        },
    ],
    "tea": [
        {
            "day_start": 1,
            "day_end": 40,
            "stage": "Post-Pruning Recovery",
            "product": "NPK (1st Split)",
            "dose_kg_per_acre": 40.0,
            "nutrients": "Nitrogen + Potash + Sulphur",
            "note": "Apply first spring/monsoon split once bud break starts and soil has moisture.",
        },
        {
            "day_start": 45,
            "day_end": 110,
            "stage": "Active Flush Growth",
            "product": "Urea + MOP (2nd Split)",
            "dose_kg_per_acre": 35.0,
            "nutrients": "Nitrogen + Potassium",
            "note": "Supports vegetative shoot flushes; confirm bush soil pH (4.5–5.5).",
        },
        {
            "day_start": 115,
            "day_end": 180,
            "stage": "Peak Flush Maintenance",
            "product": "Zinc Sulphate + NPK Foliar",
            "dose_kg_per_acre": 10.0,
            "nutrients": "Zinc + Micronutrients",
            "note": "Foliar zinc spray boosts shoot vigour during active plucking cycles.",
        },
    ],
}

DEFAULT_FERTILIZER_SCHEDULE: List[Dict[str, Any]] = [
    {
        "day_start": 1,
        "day_end": 12,
        "stage": "Basal (At Sowing)",
        "product": "DAP (45 kg) + MOP (20 kg)",
        "dose_kg_per_acre": 65.0,
        "nutrients": "Phosphorus + Potash + Starter N",
        "note": "Incorporate into root zone at sowing or transplanting.",
    },
    {
        "day_start": 22,
        "day_end": 40,
        "stage": "Active Vegetative",
        "product": "Urea (46% N)",
        "dose_kg_per_acre": 35.0,
        "nutrients": "Nitrogen",
        "note": "Split top-dressing in moist soil after light irrigation.",
    },
    {
        "day_start": 45,
        "day_end": 75,
        "stage": "Reproductive / Flowering",
        "product": "NPK 19:19:19 or Urea (25 kg)",
        "dose_kg_per_acre": 25.0,
        "nutrients": "Balanced NPK",
        "note": "Apply before flowering peak; avoid spraying or spreading before heavy rain.",
    },
    {
        "day_start": 80,
        "day_end": 180,
        "stage": "Maturation & Harvest",
        "product": "No Heavy N Required",
        "dose_kg_per_acre": 0.0,
        "nutrients": "Maintenance",
        "note": "Focus on moisture management and harvest readiness.",
    },
]

# Critical water sensitivity per crop stage
CRITICAL_IRRIGATION_DAYS: Dict[str, List[Tuple[int, int, str, int]]] = {
    "wheat": [
        (18, 25, "Crown Root Initiation (CRI)", 50),
        (40, 48, "Late Tillering", 50),
        (60, 68, "Jointing", 50),
        (80, 90, "Flowering / Anthesis", 55),
        (98, 108, "Milk / Dough Stage", 45),
    ],
    "rice": [
        (1, 20, "Transplanting & Rooting", 50),
        (21, 50, "Active Tillering (AWD cycle)", 45),
        (51, 75, "Panicle Initiation (Critical)", 60),
        (76, 95, "Flowering", 55),
    ],
    "maize": [
        (18, 28, "Knee-High Vegetative", 45),
        (48, 65, "Tasseling & Silking (Critical)", 60),
        (70, 82, "Grain Filling", 50),
    ],
    "potato": [
        (12, 22, "Stolon Initiation", 35),
        (30, 55, "Tuber Initiation & Bulking (Critical)", 45),
        (60, 80, "Tuber Enlargement", 40),
    ],
    "tomato": [
        (1, 15, "Transplant Establishment", 30),
        (35, 65, "Flowering & Fruit Set (Critical)", 40),
        (66, 95, "Fruit Development", 35),
    ],
}

SCHEMES_CATALOG: List[Dict[str, Any]] = [
    {
        "id": "pm-kisan",
        "name": "PM-KISAN Samman Nidhi",
        "short_benefit": "₹6,000/year direct income support",
        "category": "Income Support",
        "description": "Direct Benefit Transfer of ₹6,000 per year in three ₹2,000 installments to landholding farmer families.",
        "eligibility_summary": "All cultivable landholding farmer families with valid Aadhaar & bank linkage.",
        "documents": ["Aadhaar Card", "Land Ownership Records (Khatauni/Jamabandi)", "Bank Account (DBT enabled)"],
        "portal_url": "https://pmkisan.gov.in/",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "pmfby",
        "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        "short_benefit": "Crop loss insurance from 1.5%–2% premium",
        "category": "Crop Insurance",
        "description": "Covers yield losses from drought, flood, hailstorm, pests, and post-harvest calamities at subsidized farmer premiums (1.5% Rabi, 2% Kharif, 5% horticulture).",
        "eligibility_summary": "All farmers growing notified crops in notified areas (loanee & non-loanee).",
        "documents": ["Aadhaar Card", "Land Record / Tenancy Proof", "Sowing Certificate", "Bank Passbook"],
        "portal_url": "https://pmfby.gov.in/",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "kcc",
        "name": "Kisan Credit Card (KCC)",
        "short_benefit": "Crop loans at ~4% effective interest",
        "category": "Credit & Finance",
        "description": "Timely short-term working capital for seeds, fertilizers, and farm operations with interest subvention bringing effective rate to 4% p.a. on prompt repayment.",
        "eligibility_summary": "Owner cultivators, tenant farmers, and sharecroppers.",
        "documents": ["KYC (Aadhaar/PAN)", "Land Holding Proof", "Passport Photo"],
        "portal_url": "https://www.myscheme.gov.in/schemes/kcc",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "shc",
        "name": "Soil Health Card Scheme",
        "short_benefit": "Free soil nutrient testing & NPK card",
        "category": "Soil & Inputs",
        "description": "Free lab testing of N, P, K, pH, organic carbon, and micronutrients every 2–3 years to optimize fertilizer spend.",
        "eligibility_summary": "All farmers across India via local Krishi Vigyan Kendra / State Agri Dept.",
        "documents": ["Aadhaar Card", "Field Plot / Khasra Details"],
        "portal_url": "https://soilhealth.dac.gov.in/",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "pmksy-pdmc",
        "name": "PMKSY – Per Drop More Crop",
        "short_benefit": "45%–55% subsidy on drip & sprinkler sets",
        "category": "Micro-Irrigation",
        "description": "Financial assistance for installing drip or sprinkler irrigation systems (55% for small/marginal farmers, 45% for others, plus state top-ups).",
        "eligibility_summary": "Farmers adopting water-saving drip/sprinkler irrigation for field or horticultural crops.",
        "documents": ["Aadhaar Card", "Land Records", "Bank Details", "Vendor Quotation"],
        "portal_url": "https://pmksy.gov.in/",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "enam",
        "name": "e-NAM (National Agriculture Market)",
        "short_benefit": "Online mandi bidding across APMC markets",
        "category": "Market Access",
        "description": "Pan-India electronic trading portal connecting APMC mandis for transparent auction bidding and direct e-payment.",
        "eligibility_summary": "All farmers selling produce at e-NAM integrated mandis.",
        "documents": ["Aadhaar / Voter ID", "Bank Account & IFSC", "Mandi Gate Entry Pass"],
        "portal_url": "https://www.enam.gov.in/",
        "crops": ["all"],
        "states": ["all"],
    },
    {
        "id": "midh",
        "name": "Mission for Integrated Development of Horticulture (MIDH)",
        "short_benefit": "Up to 40%–50% subsidy for horticulture & cold storage",
        "category": "Horticulture",
        "description": "Supports protected cultivation, quality planting material, packhouses, and orchard rejuvenation for fruits, vegetables, and plantation crops.",
        "eligibility_summary": "Farmers cultivating Tomato, Potato, Apple, Tea, or horticultural crops.",
        "documents": ["Aadhaar Card", "Land Records", "Horticulture Project Proposal"],
        "portal_url": "https://midh.gov.in/",
        "crops": ["tomato", "potato", "apple", "tea", "cassava", "onion"],
        "states": ["all"],
    },
    {
        "id": "punjab-dsr",
        "name": "Punjab DSR (Direct Seeded Rice) Incentive",
        "short_benefit": "₹1,500/acre incentive for water-saving paddy",
        "category": "State Incentive",
        "description": "State financial assistance of ₹1,500 per acre to encourage Direct Seeded Rice and conserve groundwater.",
        "eligibility_summary": "Paddy farmers in Punjab adopting verified DSR sowing.",
        "documents": ["Aadhaar", "Anaj Kharid Registration", "Fard / Land Proof"],
        "portal_url": "https://agripb.gov.in/",
        "crops": ["rice"],
        "states": ["punjab"],
    },
    {
        "id": "haryana-mbvy",
        "name": "Haryana Mera Pani Meri Virasat",
        "short_benefit": "₹7,000/acre for crop diversification",
        "category": "State Incentive",
        "description": "Provides ₹7,000/acre incentive to farmers diversifying away from water-intensive paddy into Maize, Cotton, or pulses.",
        "eligibility_summary": "Haryana farmers cultivating Maize, Cotton, or alternative crops.",
        "documents": ["Parivar Pehchan Patra", "Meri Fasal Mera Byora Registration"],
        "portal_url": "https://fasal.haryana.gov.in/",
        "crops": ["maize", "cotton"],
        "states": ["haryana"],
    },
]


def get_fertilizer_plan(
    crop_name: str,
    sowing_date: Any = None,
    stage_offset_days: int = 0,
    land_area: float = 1.0,
    land_unit: str = "Acres",
    soil_type: Optional[str] = None,
    rain_soon: bool = False,
) -> Dict[str, Any]:
    das, stage_name, _, total_days, progress_pct = compute_crop_progress(
        crop_name, sowing_date=sowing_date, stage_offset_days=stage_offset_days
    )
    key = normalize_crop_key(crop_name)
    schedule = FERTILIZER_SCHEDULES.get(key, DEFAULT_FERTILIZER_SCHEDULE)
    acres = max(0.25, float(land_area or 1.0))

    steps = []
    active_step = schedule[-1]
    next_due_step = None

    for idx, item in enumerate(schedule):
        if das > item["day_end"]:
            status = "completed"
        elif item["day_start"] <= das <= item["day_end"]:
            status = "due_now"
            active_step = item
        else:
            status = "upcoming"
            if next_due_step is None and das < item["day_start"]:
                next_due_step = item

        total_kg = round(item["dose_kg_per_acre"] * acres, 1)
        steps.append(
            {
                "step_number": idx + 1,
                "day_window": f"Day {item['day_start']}–{item['day_end']}",
                "stage": item["stage"],
                "product": item["product"],
                "dose_per_acre_kg": item["dose_kg_per_acre"],
                "total_dose_kg": total_kg,
                "nutrients": item["nutrients"],
                "note": item["note"],
                "status": status,
            }
        )

    # Pick most actionable step for dashboard summary (current due window, or next upcoming window)
    summary_step = active_step
    summary_status = "Due Now"
    if das > active_step["day_end"]:
        summary_status = "Completed"
    elif das < active_step["day_start"]:
        summary_status = f"In {active_step['day_start'] - das} days"
    if active_step["dose_kg_per_acre"] == 0 and next_due_step is None:
        # Check if an earlier step was upcoming
        first_upcoming = next((s for s in schedule if das < s["day_start"]), None)
        if first_upcoming:
            summary_step = first_upcoming
            summary_status = f"In {first_upcoming['day_start'] - das} days"
        else:
            summary_status = "Cycle Complete"
    elif das < schedule[0]["day_start"]:
        summary_step = schedule[0]
        summary_status = "Due Now"
    elif not any(s["day_start"] <= das <= s["day_end"] for s in schedule):
        first_upcoming = next((s for s in schedule if das < s["day_start"]), None)
        if first_upcoming:
            summary_step = first_upcoming
            summary_status = f"Due in {first_upcoming['day_start'] - das}d"

    total_recommended = round(summary_step["dose_kg_per_acre"] * acres, 1)
    soil_note = (
        f"Adjusted guidance for {soil_type} soil: split nitrogen doses carefully to prevent leaching."
        if soil_type and soil_type.lower() != "unknown"
        else "Tip: Verify field NPK levels with a Soil Health Card at your nearest KVK."
    )
    rain_warning = (
        "Rain is forecast within 48 hours—delay top-dressing Urea until rain stops to avoid runoff."
        if rain_soon
        else None
    )

    return {
        "crop_name": crop_name,
        "days_after_sowing": das,
        "stage_name": stage_name,
        "total_duration_days": total_days,
        "progress_pct": progress_pct,
        "land_area": land_area,
        "land_unit": land_unit or "Acres",
        "soil_type": soil_type or "Loamy",
        "next_recommendation": {
            "product": summary_step["product"],
            "stage": summary_step["stage"],
            "dose_per_acre_kg": summary_step["dose_kg_per_acre"],
            "total_dose_kg": total_recommended,
            "due_window": f"Day {summary_step['day_start']}–{summary_step['day_end']}",
            "status_label": summary_status,
            "note": summary_step["note"],
        },
        "soil_note": soil_note,
        "rain_warning": rain_warning,
        "schedule": steps,
    }


async def get_irrigation_plan(
    crop_name: str,
    sowing_date: Any = None,
    stage_offset_days: int = 0,
    land_area: float = 1.0,
    soil_type: Optional[str] = None,
    irrigation_source: Optional[str] = None,
    latitude: Optional[float] = None,
    longitude: Optional[float] = None,
) -> Dict[str, Any]:
    das, stage_name, _, total_days, progress_pct = compute_crop_progress(
        crop_name, sowing_date=sowing_date, stage_offset_days=stage_offset_days
    )
    key = normalize_crop_key(crop_name)

    lat = latitude if latitude is not None else 28.6139
    lon = longitude if longitude is not None else 77.2090

    daily_forecast: List[Dict[str, Any]] = []
    try:
        weather = await get_weather_intelligence(
            latitude=lat, longitude=lon, crop=crop_name, crop_stage=stage_name
        )
        daily_forecast = weather.get("daily_forecast") or []
    except Exception:
        daily_forecast = []

    today_w = daily_forecast[0] if len(daily_forecast) > 0 else {}
    tomorrow_w = daily_forecast[1] if len(daily_forecast) > 1 else {}

    today_rain = float(today_w.get("precipitation_mm") or 0.0)
    tomorrow_rain = float(tomorrow_w.get("precipitation_mm") or 0.0)
    rain_prob_48h = max(
        float(today_w.get("precipitation_probability_max_pct") or 0.0),
        float(tomorrow_w.get("precipitation_probability_max_pct") or 0.0),
    )
    et0 = float(today_w.get("et0_mm") or 3.5)
    tmax = float(today_w.get("temperature_max_c") or 28.0)

    critical_windows = CRITICAL_IRRIGATION_DAYS.get(key, [(15, 30, "Establishment", 40), (50, 75, "Flowering", 50)])
    in_critical = next(
        ((label, mm) for start, end, label, mm in critical_windows if start <= das <= end),
        None,
    )

    soil_lower = (soil_type or "loamy").lower()
    soil_factor = 0.85 if "sandy" in soil_lower else (1.15 if "clay" in soil_lower else 1.0)
    recommended_mm = round((in_critical[1] if in_critical else 45) * soil_factor)

    if today_rain >= 10 or tomorrow_rain >= 12 or rain_prob_48h >= 55:
        decision = "Skip — Rain Expected"
        should_irrigate = False
        timing = "Wait 48 hours and re-check soil moisture"
        reason = (
            f"Forecast shows {max(today_rain, tomorrow_rain):.1f} mm rainfall "
            f"({int(rain_prob_48h)}% probability) within 48h. Delaying saves water and prevents waterlogging."
        )
        water_label = "0 mm (Rely on rainfall)"
    elif in_critical or et0 >= 4.5 or tmax >= 34:
        decision = "Irrigate Today"
        should_irrigate = True
        timing = "Early morning (6:00–9:00 AM) or late evening"
        stage_reason = f"Active critical stage ({in_critical[0]})." if in_critical else f"High evapotranspiration (ET₀ {et0:.1f} mm/day)."
        reason = f"{stage_reason} Low 48-hour rain chance ({int(rain_prob_48h)}%), so timely irrigation protects yield."
        water_label = f"~{recommended_mm} mm light irrigation"
    else:
        decision = "Monitor Moisture"
        should_irrigate = False
        timing = "Irrigate within 2–3 days if top 5 cm soil is dry"
        reason = (
            f"Moderate evaporative demand (ET₀ {et0:.1f} mm/day) and crop is in {stage_name}. "
            "Check topsoil moisture before running pump."
        )
        water_label = f"{recommended_mm} mm when soil dries"

    method_note = (
        f"Using {irrigation_source}." if irrigation_source
        else ("Use Alternate Wetting & Drying (AWD) to save 15–25% water." if key == "rice" else "Drip or sprinkler methods improve water efficiency up to 75–90%.")
    )

    weekly_plan = []
    for idx, day in enumerate(daily_forecast[:7]):
        r_mm = float(day.get("precipitation_mm") or 0.0)
        r_prob = float(day.get("precipitation_probability_max_pct") or 0.0)
        day_et0 = float(day.get("et0_mm") or 3.5)
        if r_mm >= 8 or r_prob >= 55:
            status = "Skip (Rain)"
        elif idx == 0 and should_irrigate:
            status = f"Irrigate ({recommended_mm} mm)"
        elif day_et0 >= 5.0 and idx in (2, 5):
            status = "Check / Light Water"
        else:
            status = "Hold"
        weekly_plan.append(
            {
                "date": day.get("date"),
                "temp_max_c": day.get("temperature_max_c"),
                "rain_mm": r_mm,
                "rain_prob_pct": r_prob,
                "et0_mm": day_et0,
                "action": status,
            }
        )

    return {
        "crop_name": crop_name,
        "days_after_sowing": das,
        "stage_name": stage_name,
        "total_duration_days": total_days,
        "progress_pct": progress_pct,
        "soil_type": soil_type or "Loamy",
        "irrigation_source": irrigation_source or "Tubewell / Canal",
        "decision": decision,
        "should_irrigate": should_irrigate,
        "recommended_water": water_label,
        "recommended_timing": timing,
        "reason": reason,
        "method_note": method_note,
        "rain_probability_48h": round(rain_prob_48h),
        "et0_today_mm": round(et0, 1),
        "weekly_schedule": weekly_plan,
    }


def get_applicable_schemes(
    crop_name: str,
    state: Optional[str] = None,
    land_area: Optional[float] = None,
) -> Dict[str, Any]:
    crop_key = normalize_crop_key(crop_name)
    state_key = (state or "").strip().lower()

    eligible: List[Dict[str, Any]] = []
    for s in SCHEMES_CATALOG:
        crop_match = "all" in s["crops"] or crop_key in s["crops"]
        state_match = "all" in s["states"] or (state_key and any(st in state_key for st in s["states"]))
        if crop_match and state_match:
            # Score crop/state-specific schemes higher so the highlighted card feels tailored
            priority = (0 if "all" not in s["states"] else 1) + (0 if "all" not in s["crops"] else 1)
            eligible.append({**s, "_priority": priority})

    eligible.sort(key=lambda item: item["_priority"])
    cleaned = [{k: v for k, v in item.items() if k != "_priority"} for item in eligible]

    highlighted = cleaned[0] if cleaned else SCHEMES_CATALOG[0]
    land_note = (
        f"Small/marginal landholding ({land_area} acres) qualifies for higher 55% micro-irrigation subsidy."
        if land_area is not None and land_area <= 5.0
        else "Eligible across standard farmer categories."
    )

    return {
        "crop_name": crop_name,
        "state": state or "All India",
        "eligible_count": len(cleaned),
        "land_note": land_note,
        "highlighted_scheme": highlighted,
        "schemes": cleaned,
    }
