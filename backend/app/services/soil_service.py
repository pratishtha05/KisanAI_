from __future__ import annotations

import logging
from typing import Any, Dict, Optional

import httpx

logger = logging.getLogger(__name__)

SOILGRIDS_QUERY_URL = "https://rest.isric.org/soilgrids/v2.0/properties/query"
_SOIL_CACHE: Dict[tuple[float, float], Dict[str, Any]] = {}


def classify_usda_soil_texture(
    sand_pct: Optional[float],
    silt_pct: Optional[float],
    clay_pct: Optional[float],
) -> str:
    """Classify soil texture from sand, silt, and clay percentages using USDA texture boundaries."""
    if sand_pct is None or silt_pct is None or clay_pct is None:
        return "Loamy"

    total = sand_pct + silt_pct + clay_pct
    if total <= 0:
        return "Loamy"

    s = (sand_pct / total) * 100.0
    si = (silt_pct / total) * 100.0
    c = (clay_pct / total) * 100.0

    if c >= 40.0:
        if si >= 40.0:
            return "Silty Clay"
        if s > 45.0:
            return "Sandy Clay"
        return "Clayey"

    if c >= 27.0:
        if s <= 20.0:
            return "Silty Clay Loam"
        if s <= 45.0:
            return "Clay Loam"
        return "Sandy Clay Loam"

    if c >= 20.0 and s > 45.0 and si < 28.0:
        return "Sandy Clay Loam"

    if (si + 1.5 * c) < 15.0:
        return "Sandy"
    if (si + 1.5 * c) >= 15.0 and (si + 2.0 * c) < 30.0:
        return "Loamy Sand"

    if (7.0 <= c < 20.0 and s > 52.0 and (si + 2.0 * c) >= 30.0) or (
        c < 7.0 and si < 50.0 and 43.0 <= s <= 52.0
    ):
        return "Sandy Loam"

    if si >= 80.0 and c < 12.0:
        return "Silty"

    if (si >= 50.0 and 12.0 <= c < 27.0) or (50.0 <= si < 80.0 and c < 12.0):
        return "Silt Loam"

    return "Loamy"


def _extract_layer_value(layers: list[Dict[str, Any]], prop_name: str) -> Optional[float]:
    for layer in layers:
        if layer.get("name") != prop_name:
            continue
        unit_measure = layer.get("unit_measure") or {}
        d_factor = float(unit_measure.get("d_factor") or 10.0)
        depths = layer.get("depths") or []
        for target_depth in ("0-5cm", "5-15cm"):
            for d in depths:
                if d.get("label") == target_depth:
                    raw = (d.get("values") or {}).get("mean")
                    if raw is not None:
                        return round(float(raw) / d_factor, 1)
    return None


def _query_soilgrids(lat: float, lon: float, timeout: float = 12.0) -> Optional[Dict[str, Optional[float]]]:
    params = [
        ("lat", f"{lat:.5f}"),
        ("lon", f"{lon:.5f}"),
        ("property", "sand"),
        ("property", "silt"),
        ("property", "clay"),
        ("property", "phh2o"),
        ("depth", "0-5cm"),
        ("depth", "5-15cm"),
        ("value", "mean"),
    ]
    with httpx.Client(timeout=timeout, follow_redirects=True) as client:
        resp = client.get(SOILGRIDS_QUERY_URL, params=params)
        resp.raise_for_status()
        payload = resp.json()

    layers = ((payload or {}).get("properties") or {}).get("layers") or []
    if not layers:
        return None

    sand = _extract_layer_value(layers, "sand")
    silt = _extract_layer_value(layers, "silt")
    clay = _extract_layer_value(layers, "clay")
    ph = _extract_layer_value(layers, "phh2o")

    if sand is None and silt is None and clay is None:
        return None

    return {
        "sand_pct": sand,
        "silt_pct": silt,
        "clay_pct": clay,
        "ph": ph,
    }


def _regional_fallback(lat: float, lon: float) -> Dict[str, Any]:
    """Broad regional Indian soil estimate when SoilGrids returns masked/null pixels or is unreachable."""
    # Indo-Gangetic alluvial plains (Punjab, Haryana, UP, Bihar)
    if 25.0 <= lat <= 32.5 and 73.5 <= lon <= 87.5:
        return {
            "soil_type": "Loamy",
            "sand_pct": 42.0,
            "silt_pct": 38.0,
            "clay_pct": 20.0,
            "ph": 7.4,
            "resolution_m": 250,
            "source": "regional_fallback",
        }
    # Deccan plateau / black cotton soil belt (Maharashtra, MP, Gujarat)
    if 16.0 <= lat <= 24.5 and 72.5 <= lon <= 80.5:
        return {
            "soil_type": "Clay Loam",
            "sand_pct": 28.0,
            "silt_pct": 34.0,
            "clay_pct": 38.0,
            "ph": 7.6,
            "resolution_m": 250,
            "source": "regional_fallback",
        }
    # Western desert / arid belt
    if 24.0 <= lat <= 30.0 and 69.0 <= lon < 73.5:
        return {
            "soil_type": "Sandy Loam",
            "sand_pct": 66.0,
            "silt_pct": 22.0,
            "clay_pct": 12.0,
            "ph": 7.9,
            "resolution_m": 250,
            "source": "regional_fallback",
        }
    return {
        "soil_type": "Loamy",
        "sand_pct": 40.0,
        "silt_pct": 36.0,
        "clay_pct": 24.0,
        "ph": 7.0,
        "resolution_m": 250,
        "source": "regional_fallback",
    }


def detect_soil_from_coordinates(lat: float, lon: float) -> Dict[str, Any]:
    """Query ISRIC SoilGrids REST API at 250 m resolution and classify soil type."""
    cache_key = (round(lat, 3), round(lon, 3))
    if cache_key in _SOIL_CACHE:
        return _SOIL_CACHE[cache_key]

    try:
        props = None
        for dlat, dlon in ((0.0, 0.0), (0.045, 0.045), (-0.045, -0.045)):
            props = _query_soilgrids(lat + dlat, lon + dlon)
            if props is not None:
                break

        if props is not None:
            soil_type = classify_usda_soil_texture(
                props["sand_pct"], props["silt_pct"], props["clay_pct"]
            )
            result = {
                "soil_type": soil_type,
                "sand_pct": props["sand_pct"],
                "silt_pct": props["silt_pct"],
                "clay_pct": props["clay_pct"],
                "ph": props["ph"],
                "resolution_m": 250,
                "source": "soilgrids_v2",
            }
            if len(_SOIL_CACHE) > 256:
                _SOIL_CACHE.clear()
            _SOIL_CACHE[cache_key] = result
            return result
    except Exception as exc:
        logger.warning("SoilGrids lookup failed for (%.4f, %.4f): %s", lat, lon, exc)

    return _regional_fallback(lat, lon)
