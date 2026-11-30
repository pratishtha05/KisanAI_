from datetime import date, timedelta
from typing import Dict, List, Optional, Tuple

# Stage schedules aligned with PAU / ICAR crop timelines:
# (total_duration_days, list of (max_day, stage_name, short_advisor_stage))
CROP_STAGE_DEFINITIONS: Dict[str, Tuple[int, List[Tuple[int, str, str]]]] = {
    "wheat": (
        145,
        [
            (20, "Establishment", "sown"),
            (40, "Crown Root Initiation", "veg"),
            (65, "Tillering", "veg"),
            (85, "Jointing & Booting", "veg"),
            (105, "Flowering & Milk Stage", "flower"),
            (130, "Grain Filling", "flower"),
            (145, "Maturity & Harvest", "harvest"),
        ],
    ),
    "rice": (
        125,
        [
            (15, "Seedling / Transplanting", "sown"),
            (45, "Active Tillering", "veg"),
            (65, "Panicle Initiation", "veg"),
            (85, "Flowering / Heading", "flower"),
            (105, "Grain Filling", "flower"),
            (125, "Maturity & Harvest", "harvest"),
        ],
    ),
    "maize": (
        105,
        [
            (20, "Emergence", "sown"),
            (44, "Vegetative Growth", "veg"),
            (54, "Pre-tasselling", "veg"),
            (72, "Tasseling & Silking", "flower"),
            (95, "Cob & Grain Filling", "flower"),
            (105, "Physiological Maturity", "harvest"),
        ],
    ),
    "potato": (
        100,
        [
            (14, "Sprouting & Emergence", "sown"),
            (29, "Stolon Formation", "veg"),
            (44, "Tuber Initiation", "flower"),
            (79, "Tuber Bulking", "flower"),
            (100, "Tuber Maturation", "harvest"),
        ],
    ),
    "tomato": (
        110,
        [
            (20, "Transplant Establishment", "sown"),
            (45, "Vegetative Growth", "veg"),
            (70, "Flowering & Fruit Set", "flower"),
            (110, "Fruit Ripening & Harvest", "harvest"),
        ],
    ),
    "sugarcane": (
        360,
        [
            (45, "Germination", "sown"),
            (120, "Tillering", "veg"),
            (270, "Grand Growth", "veg"),
            (360, "Ripening & Maturity", "harvest"),
        ],
    ),
    "cotton": (
        160,
        [
            (20, "Seedling Emergence", "sown"),
            (55, "Vegetative & Squaring", "veg"),
            (100, "Flowering & Boll Set", "flower"),
            (160, "Boll Opening & Harvest", "harvest"),
        ],
    ),
    "mustard": (
        115,
        [
            (18, "Emergence", "sown"),
            (45, "Rosette & Stem Elongation", "veg"),
            (75, "Flowering", "flower"),
            (115, "Pod Filling & Maturity", "harvest"),
        ],
    ),
    "apple": (
        180,
        [
            (30, "Bud Break & Green Tip", "sown"),
            (65, "Blossom & Fruit Set", "flower"),
            (135, "Fruit Development", "veg"),
            (180, "Coloration & Harvest", "harvest"),
        ],
    ),
    "tea": (
        180,
        [
            (35, "Post-Pruning Recovery", "sown"),
            (95, "Active Flush Growth", "veg"),
            (145, "Peak Plucking Flush", "flower"),
            (180, "Late Season Maintenance", "harvest"),
        ],
    ),
    "cassava": (
        240,
        [
            (30, "Sprouting & Rooting", "sown"),
            (90, "Canopy Establishment", "veg"),
            (180, "Tuber Bulking", "flower"),
            (240, "Starch Accumulation & Harvest", "harvest"),
        ],
    ),
}

DEFAULT_DURATION = 120
DEFAULT_STAGES: List[Tuple[int, str, str]] = [
    (18, "Emergence", "sown"),
    (55, "Vegetative Growth", "veg"),
    (85, "Flowering & Fruit Set", "flower"),
    (120, "Maturation & Harvest", "harvest"),
]

STAGE_TO_DEFAULT_DAS = {
    "sown": 7,
    "veg": 35,
    "flower": 68,
    "harvest": 102,
}


def normalize_crop_key(crop_name: Optional[str]) -> str:
    c = (crop_name or "").strip().lower()
    if "corn" in c or "maize" in c:
        return "maize"
    if "rice" in c or "paddy" in c:
        return "rice"
    for key in CROP_STAGE_DEFINITIONS:
        if key in c:
            return key

    
    return c or "wheat"


def normalize_stage_text(stage_name: Optional[str]) -> str:
    """
    Normalize a crop-stage label for comparison.
    This does not translate or change the displayed stage name.
    """
    if not stage_name:
        return ""

    stage = stage_name.strip().lower()
    stage = stage.replace("&", "and")
    stage = stage.replace("/", " ")
    stage = stage.replace("-", " ")
    stage = stage.replace("_", " ")

    return " ".join(stage.split())



def get_canonical_stage_id(
    crop_name: str,
    stage_name: Optional[str],
) -> Optional[str]:
    """
    Resolve an existing crop-stage label to the canonical
    stage ID defined in CROP_STAGE_DEFINITIONS.
    """
    if not stage_name:
        return None

    crop_key = normalize_crop_key(crop_name)
    _, stages = CROP_STAGE_DEFINITIONS.get(
        crop_key,
        (DEFAULT_DURATION, DEFAULT_STAGES),
    )

    normalized_input = normalize_stage_text(stage_name)

    # First check whether the supplied name is an alias.
    crop_aliases = CROP_STAGE_ALIASES.get(crop_key, {})

    alias_target = crop_aliases.get(normalized_input)

    # If it is an alias, resolve using its canonical display name.
    if alias_target:
        normalized_input = normalize_stage_text(alias_target)

    # Match against the authoritative farmer-profile stages.
    for _, canonical_name, _ in stages:
        if normalize_stage_text(canonical_name) == normalized_input:
            return normalize_stage_text(canonical_name).replace(" ", "_")

    # Unknown names must not silently become another stage.
    return None



# Alternative names used by existing intelligence modules.
# Keys are normalized crop names and values map existing labels
# to the canonical farmer-profile stage labels.

CROP_STAGE_ALIASES = {
    "wheat": {
        "heading flowering": "Flowering & Milk Stage",
        "jointing": "Jointing & Booting",
        "booting": "Jointing & Booting",
    },
    "rice": {
        "establishment": "Seedling / Transplanting",
        "transplanting": "Seedling / Transplanting",
        "nursery": "Seedling / Transplanting",
        "tillering": "Active Tillering",
        "flowering": "Flowering / Heading",
        "heading": "Flowering / Heading",
        "maturity": "Maturity & Harvest",
    },
    "maize": {
        "establishment": "Emergence",
        "vegetative": "Vegetative Growth",
        "tasselling": "Tasseling & Silking",
        "tasseling": "Tasseling & Silking",
        "silking": "Tasseling & Silking",
        "grain filling": "Cob & Grain Filling",
        "maturity": "Physiological Maturity",
    },
    "potato": {
        "establishment": "Sprouting & Emergence",
        "emergence": "Sprouting & Emergence",
        "maturity": "Tuber Maturation",
    },
    "tomato": {
        "establishment": "Transplant Establishment",
        "transplanting": "Transplant Establishment",
        "flowering": "Flowering & Fruit Set",
        "fruit set": "Flowering & Fruit Set",
        "maturity": "Fruit Ripening & Harvest",
    },
    "sugarcane": {
        "establishment": "Germination",
        "maturity": "Ripening & Maturity",
    },
    "cotton": {
        "establishment": "Seedling Emergence",
        "seedling": "Seedling Emergence",
        "flowering": "Flowering & Boll Set",
        "maturity": "Boll Opening & Harvest",
    },
    "mustard": {
        "establishment": "Emergence",
        "vegetative": "Rosette & Stem Elongation",
        "maturity": "Pod Filling & Maturity",
    },
    "apple": {
        "active growth": "Bud Break & Green Tip",
        "flowering": "Blossom & Fruit Set",
        "maturity": "Coloration & Harvest",
    },
    "tea": {
        "active growth": "Active Flush Growth",
        "flowering": "Peak Plucking Flush",
        "maturity": "Late Season Maintenance",
    },
    "cassava": {
        "establishment": "Sprouting & Rooting",
        "root bulking": "Tuber Bulking",
        "maturity": "Starch Accumulation & Harvest",
    },
}


def resolve_sowing_date_and_offset(
    sowing_date: Optional[date] = None,
    sowing_period: Optional[str] = None,
    sowing_month: Optional[int] = None,
    sowing_year: Optional[int] = None,
    stage_offset_days: int = 0,
    legacy_stage: Optional[str] = None,
) -> Tuple[date, int]:
    """Resolve an accurate sowing_date and stage_offset_days from exact date, Early/Mid/Late period, or stage."""
    today = date.today()
    if sowing_date is not None:
        return min(sowing_date, today), stage_offset_days

    if sowing_period and sowing_month:
        year = sowing_year or today.year
        period_day = {"early": 5, "mid": 15, "late": 25}.get(sowing_period.strip().lower(), 15)
        try:
            candidate = date(year, sowing_month, period_day)
        except ValueError:
            candidate = date(year, sowing_month, 15)

        if candidate > today:
            if year == today.year and sowing_month == today.month:
                candidate = today
            elif year >= today.year:
                candidate = date(today.year - 1, sowing_month, period_day)
            else:
                candidate = today
        return candidate, stage_offset_days

    if stage_offset_days > 0:
        return today - timedelta(days=stage_offset_days), stage_offset_days

    if legacy_stage:
        default_das = STAGE_TO_DEFAULT_DAS.get(legacy_stage.strip().lower(), 30)
        return today - timedelta(days=default_das), default_das

    # Default newly created crop with no date to Day 1
    return today, 0


def compute_crop_progress(
    crop_name: str,
    sowing_date: Optional[date] = None,
    stage_offset_days: int = 0,
) -> Tuple[int, str, str, int, int]:
    """Return (days_after_sowing, stage_name, short_stage_code, total_duration_days, progress_pct)."""
    today = date.today()
    if sowing_date is not None:
        elapsed_days = max(0, (today - sowing_date).days)
        das = max(1, elapsed_days)
    else:
        elapsed_days = max(0, stage_offset_days or 1)
        das = max(1, elapsed_days)

    key = normalize_crop_key(crop_name)
    total_days, stages = CROP_STAGE_DEFINITIONS.get(key, (DEFAULT_DURATION, DEFAULT_STAGES))

    stage_name = stages[-1][1]
    short_code = stages[-1][2]
    for max_day, label, code in stages:
        if elapsed_days <= max_day:
            stage_name = label
            short_code = code
            break

    progress_pct = max(1, min(100, round((elapsed_days / total_days) * 100)))
    return das, stage_name, short_code, total_days, progress_pct
