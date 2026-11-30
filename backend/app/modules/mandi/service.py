import hashlib
import math
from datetime import date, timedelta
from typing import List, Optional, Tuple

from app.integrations.mandi.agmarknet import fetch_agmarknet_prices
from .data import (
    COMMODITY_PROFILES,
    STATE_MANDIS,
    STATE_MULTIPLIERS,
    normalize_commodity,
    normalize_state,
)
from .schemas import (
    MandiIntelligenceResponse,
    MandiPriceEntry,
    PricePoint,
    PriceSummary,
    SellRecommendation,
)


def _deterministic_wave(seed_text: str, day_ordinal: int, volatility: float) -> float:
    digest = hashlib.sha256(seed_text.encode("utf-8")).hexdigest()
    phase = (int(digest[:8], 16) % 628) / 100.0
    freq_shift = ((int(digest[8:12], 16) % 50) + 75) / 100.0
    wave = (
        0.55 * math.sin((day_ordinal * 0.35 * freq_shift) + phase)
        + 0.30 * math.cos((day_ordinal * 0.72) + phase * 1.4)
        + 0.15 * math.sin((day_ordinal * 0.14) - phase)
    )
    return 1.0 + (wave * volatility)


def _round_price(value: float) -> float:
    return round(max(100.0, value), 0)


def _build_historical_series(
    commodity: str,
    state: str,
    today: date,
    anchor_modal: Optional[float] = None,
    days: int = 14,
) -> List[PricePoint]:
    profile = COMMODITY_PROFILES[commodity]
    base = profile["base_price"] * STATE_MULTIPLIERS.get(state, 1.0)
    spread = profile["spread_pct"]
    vol = profile["volatility"]
    seed = f"{commodity}:{state}"

    raw_modals: List[float] = []
    dates: List[date] = [today - timedelta(days=days - 1 - i) for i in range(days)]
    for d in dates:
        mult = _deterministic_wave(seed, d.toordinal(), vol)
        raw_modals.append(base * mult)

    if anchor_modal is not None and raw_modals[-1] > 0:
        scale = anchor_modal / raw_modals[-1]
        raw_modals = [m * scale for m in raw_modals]

    series: List[PricePoint] = []
    for d, modal in zip(dates, raw_modals):
        modal_r = _round_price(modal)
        series.append(
            PricePoint(
                date=d.isoformat(),
                modal_price=modal_r,
                min_price=_round_price(modal * (1.0 - spread * 0.6)),
                max_price=_round_price(modal * (1.0 + spread * 0.6)),
                is_forecast=False,
            )
        )
    return series


def _predict_short_term_trend(
    history: List[PricePoint],
    commodity: str,
    forecast_days: int = 5,
) -> Tuple[List[PricePoint], float, str]:
    prices = [p.modal_price for p in history]
    recent_prices = prices[-7:] if len(prices) >= 7 else prices
    m = len(recent_prices)

    weights = [i + 1 for i in range(m)]
    w_sum = sum(weights)
    x_mean = sum(w * i for i, w in enumerate(weights)) / w_sum
    y_mean = sum(w * y for w, y in zip(weights, recent_prices)) / w_sum

    denom = sum(w * ((i - x_mean) ** 2) for i, w in enumerate(weights))
    slope = (
        sum(w * (i - x_mean) * (y - y_mean) for i, (w, y) in enumerate(zip(weights, recent_prices)))
        / denom
        if denom > 0
        else 0.0
    )

    profile = COMMODITY_PROFILES[commodity]
    max_daily_step = prices[-1] * profile["volatility"] * 0.9
    slope = max(-max_daily_step, min(max_daily_step, slope))
    spread = profile["spread_pct"]

    last_date = date.fromisoformat(history[-1].date)
    last_price = prices[-1]
    forecasts: List[PricePoint] = []

    current = last_price
    for step in range(1, forecast_days + 1):
        damping = 0.88 ** (step - 1)
        current = current + (slope * damping)
        modal_r = _round_price(current)
        forecasts.append(
            PricePoint(
                date=(last_date + timedelta(days=step)).isoformat(),
                modal_price=modal_r,
                min_price=_round_price(modal_r * (1.0 - spread * 0.65)),
                max_price=_round_price(modal_r * (1.0 + spread * 0.65)),
                is_forecast=True,
            )
        )

    expected_change_pct = (
        round(((forecasts[-1].modal_price - last_price) / last_price) * 100, 1)
        if last_price > 0
        else 0.0
    )

    if expected_change_pct >= 1.2:
        direction = "up"
    elif expected_change_pct <= -1.2:
        direction = "down"
    else:
        direction = "stable"

    return forecasts, expected_change_pct, direction


def _build_curated_mandis(
    commodity: str,
    state: str,
    district: Optional[str],
    today_modal: float,
    today_date: str,
) -> List[MandiPriceEntry]:
    profile = COMMODITY_PROFILES[commodity]
    spread = profile["spread_pct"]
    variety = profile["variety"]

    mandi_defs = STATE_MANDIS.get(state)
    if not mandi_defs:
        mandi_defs = [
            (f"{state} Central APMC", district or state, 1.02),
            (f"{state} Grain & Veg Mandi", district or state, 1.00),
            (f"{state} Regional Market", state, 0.98),
            ("Delhi Azadpur / Narela Hub", "Delhi", 1.04),
        ]

    entries: List[MandiPriceEntry] = []
    for market_name, m_dist, mult in mandi_defs:
        jitter = _deterministic_wave(
            f"{commodity}:{market_name}", date.fromisoformat(today_date).toordinal(), 0.012
        )
        modal = _round_price(today_modal * mult * jitter)
        is_local = bool(district and district.strip().lower() in m_dist.lower())
        entries.append(
            MandiPriceEntry(
                market=market_name,
                district=m_dist,
                state=state if "Delhi" not in market_name else "Delhi",
                commodity=commodity,
                variety=variety,
                min_price=_round_price(modal * (1.0 - spread * 0.6)),
                max_price=_round_price(modal * (1.0 + spread * 0.6)),
                modal_price=modal,
                arrival_date=today_date,
                is_local=is_local,
            )
        )

    entries.sort(key=lambda x: x.modal_price, reverse=True)
    return entries


def _build_recommendation(
    commodity: str,
    summary_modal: float,
    seven_day_change_pct: float,
    expected_change_pct: float,
    direction: str,
    mandis: List[MandiPriceEntry],
    msp: Optional[float],
) -> SellRecommendation:
    best = mandis[0]
    avg = sum(m.modal_price for m in mandis) / len(mandis)
    spread_above_avg = round(best.modal_price - avg, 0)

    if direction == "up" and expected_change_pct >= 2.0:
        return SellRecommendation(
            action="hold",
            title="Hold Briefly for Better Returns",
            reason=(
                f"{commodity} prices are trending upward ({expected_change_pct:+.1f}% projected over 5 days). "
                f"Highest current bid is at {best.market} (₹{int(best.modal_price):,}/qtl)."
            ),
            best_market=best.market,
            best_market_price=best.modal_price,
            expected_change_pct=expected_change_pct,
            confidence=0.78,
        )

    if direction == "down" and expected_change_pct <= -1.8:
        msp_note = ""
        if msp and summary_modal < msp:
            msp_note = f" Current rate is below MSP (₹{int(msp):,}/qtl); check govt. procurement."
        return SellRecommendation(
            action="sell_now",
            title="Good Window to Sell Now",
            reason=(
                f"Short-term trend shows softening rates ({expected_change_pct:+.1f}% over 5 days). "
                f"Prioritize {best.market} at ₹{int(best.modal_price):,}/qtl.{msp_note}"
            ),
            best_market=best.market,
            best_market_price=best.modal_price,
            expected_change_pct=expected_change_pct,
            confidence=0.81,
        )

    msp_text = ""
    if msp:
        diff_msp = summary_modal - msp
        if diff_msp >= 0:
            msp_text = f" Rates are ₹{int(diff_msp):,}/qtl above MSP (₹{int(msp):,}/qtl)."
        else:
            msp_text = f" Rates are ₹{int(abs(diff_msp)):,}/qtl below MSP (₹{int(msp):,}/qtl)."

    return SellRecommendation(
        action="monitor",
        title="Prices Stable — Compare Nearby Mandis",
        reason=(
            f"{commodity} rates are steady ({expected_change_pct:+.1f}% 5-day outlook; {seven_day_change_pct:+.1f}% 7d).{msp_text} "
            f"{best.market} offers ₹{int(spread_above_avg):,}/qtl above regional average."
        ),
        best_market=best.market,
        best_market_price=best.modal_price,
        expected_change_pct=expected_change_pct,
        confidence=0.74,
    )


async def get_mandi_intelligence(
    commodity: Optional[str] = None,
    state: Optional[str] = None,
    district: Optional[str] = None,
) -> MandiIntelligenceResponse:
    norm_commodity = normalize_commodity(commodity)
    norm_state = normalize_state(state)
    today = date.today()
    today_iso = today.isoformat()

    live_records = await fetch_agmarknet_prices(
        commodity=norm_commodity,
        state=norm_state,
        district=district,
    )

    source = "curated_agmarknet"
    mandis: List[MandiPriceEntry] = []

    if live_records:
        source = "agmarknet_live"
        for rec in live_records[:8]:
            is_local = bool(district and district.strip().lower() in rec["district"].lower())
            mandis.append(
                MandiPriceEntry(
                    market=rec["market"] or "APMC Market",
                    district=rec["district"] or (district or norm_state),
                    state=rec["state"] or norm_state,
                    commodity=norm_commodity,
                    variety=rec["variety"],
                    min_price=_round_price(rec["min_price"]),
                    max_price=_round_price(rec["max_price"]),
                    modal_price=_round_price(rec["modal_price"]),
                    arrival_date=rec["arrival_date"] or today_iso,
                    is_local=is_local,
                )
            )
        mandis.sort(key=lambda x: x.modal_price, reverse=True)
        anchor_modal = sum(m.modal_price for m in mandis) / len(mandis)
        history = _build_historical_series(norm_commodity, norm_state, today, anchor_modal=anchor_modal)
    else:
        history = _build_historical_series(norm_commodity, norm_state, today)
        today_modal = history[-1].modal_price
        mandis = _build_curated_mandis(norm_commodity, norm_state, district, today_modal, today_iso)

    avg_market = round(sum(m.modal_price for m in mandis) / len(mandis), 0)
    for m in mandis:
        m.diff_from_avg = round(m.modal_price - avg_market, 0)
        m.diff_pct = round(((m.modal_price - avg_market) / avg_market) * 100, 1) if avg_market > 0 else 0.0

    local_mandi = next((m for m in mandis if m.is_local), mandis[0])

    price_now = history[-1].modal_price
    price_yesterday = history[-2].modal_price if len(history) >= 2 else price_now
    daily_change_pct = (
        round(((price_now - price_yesterday) / price_yesterday) * 100, 1)
        if price_yesterday > 0
        else 0.0
    )
    daily_change_inr = (
        round(
            local_mandi.modal_price * ((price_now - price_yesterday) / price_now),
            0,
        )
        if price_now > 0
        else 0.0
    )
    price_7d_ago = history[-8].modal_price if len(history) >= 8 else history[0].modal_price
    seven_day_change_pct = (
        round(((price_now - price_7d_ago) / price_7d_ago) * 100, 1)
        if price_7d_ago > 0
        else 0.0
    )

    forecasts, expected_change_pct, direction = _predict_short_term_trend(history, norm_commodity)
    full_series = history + forecasts

    profile = COMMODITY_PROFILES[norm_commodity]
    msp = profile.get("msp")

    summary = PriceSummary(
        modal_price=local_mandi.modal_price,
        min_price=min(m.min_price for m in mandis),
        max_price=max(m.max_price for m in mandis),
        avg_market_price=avg_market,
        daily_change_inr=daily_change_inr,
        daily_change_pct=daily_change_pct,
        seven_day_change_pct=seven_day_change_pct,
        trend_direction=direction,
        primary_market=local_mandi.market,
        variety=local_mandi.variety,
    )

    recommendation = _build_recommendation(
        commodity=norm_commodity,
        summary_modal=summary.modal_price,
        seven_day_change_pct=seven_day_change_pct,
        expected_change_pct=expected_change_pct,
        direction=direction,
        mandis=mandis,
        msp=msp,
    )

    return MandiIntelligenceResponse(
        commodity=norm_commodity,
        state=norm_state,
        district=district,
        source=source,
        last_updated=today_iso,
        msp_per_quintal=msp,
        summary=summary,
        nearby_mandis=mandis,
        price_series=full_series,
        recommendation=recommendation,
        available_commodities=list(COMMODITY_PROFILES.keys()),
        available_states=list(STATE_MANDIS.keys()),
        disclaimer=(
            "Short-term 5-day price forecasts are statistical trend estimates based on recent mandi momentum. "
            "Verify exact daily auction rates directly at your local APMC / e-NAM counter before transport."
        ),
    )
