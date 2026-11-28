import logging
from typing import Any, Dict, List, Optional

import httpx

from app.core.config import settings

log = logging.getLogger("kisanai.mandi")

AGMARKNET_RESOURCE_URL = (
    "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"
)


def _to_float(value: Any) -> Optional[float]:
    try:
        if value is None or value == "":
            return None
        return float(value)
    except (TypeError, ValueError):
        return None


async def fetch_agmarknet_prices(
    commodity: str,
    state: Optional[str] = None,
    district: Optional[str] = None,
    limit: int = 25,
) -> Optional[List[Dict[str, Any]]]:
    """Fetch live mandi prices from data.gov.in Agmarknet API when MANDI_API_KEY is configured."""
    mandi_mode = getattr(settings, "MANDI_MODE", "hybrid")
    mandi_api_key = getattr(settings, "MANDI_API_KEY", "")
    if str(mandi_mode).lower() == "mock" or not str(mandi_api_key).strip():
        return None

    params: Dict[str, Any] = {
        "api-key": str(mandi_api_key).strip(),
        "format": "json",
        "limit": limit,
        "filters[commodity]": commodity,
    }
    if state:
        params["filters[state]"] = state
    if district:
        params["filters[district]"] = district

    timeout = httpx.Timeout(8.0, connect=4.0)
    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(AGMARKNET_RESOURCE_URL, params=params)
            response.raise_for_status()
            payload = response.json()
    except Exception as exc:
        log.warning("Agmarknet live fetch failed (%s); falling back to benchmark data", exc)
        return None

    raw_records = payload.get("records") or []
    normalized: List[Dict[str, Any]] = []
    for row in raw_records:
        modal = _to_float(row.get("modal_price"))
        min_p = _to_float(row.get("min_price"))
        max_p = _to_float(row.get("max_price"))
        if modal is None:
            continue
        normalized.append(
            {
                "market": str(row.get("market") or "").strip(),
                "district": str(row.get("district") or "").strip(),
                "state": str(row.get("state") or "").strip(),
                "commodity": str(row.get("commodity") or commodity).strip(),
                "variety": str(row.get("variety") or "FAQ").strip(),
                "min_price": min_p if min_p is not None else modal,
                "max_price": max_p if max_p is not None else modal,
                "modal_price": modal,
                "arrival_date": str(row.get("arrival_date") or "").strip(),
            }
        )

    return normalized or None
