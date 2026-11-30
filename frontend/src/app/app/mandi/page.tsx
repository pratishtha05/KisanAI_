"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  IndianRupee,
  MapPin,
  Award,
  AlertTriangle,
  Info,
  Clock,
  CheckCircle2,
  Eye,
  Calculator,
  Truck,
  Scale,
  Calendar,
} from "lucide-react";

import api from "@/lib/api";
import { useLanguage, translateCropLabel } from "@/lib/LanguageContext";
import { useActiveCrop } from "@/lib/ActiveCropContext";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

type MandiPriceEntry = {
  market: string;
  district: string;
  state: string;
  commodity: string;
  variety: string;
  min_price: number;
  max_price: number;
  modal_price: number;
  unit: string;
  arrival_date: string;
  is_local: boolean;
  diff_from_avg: number;
  diff_pct: number;
};

type PricePoint = {
  date: string;
  modal_price: number;
  min_price: number;
  max_price: number;
  is_forecast: boolean;
};

type MandiIntelligence = {
  commodity: string;
  state: string;
  district?: string | null;
  source: "agmarknet_live" | "curated_agmarknet";
  last_updated: string;
  msp_per_quintal?: number | null;
  summary: {
    modal_price: number;
    min_price: number;
    max_price: number;
    avg_market_price: number;
    daily_change_inr?: number;
    daily_change_pct?: number;
    seven_day_change_pct: number;
    trend_direction: "up" | "down" | "stable";
    primary_market: string;
    variety?: string;
    unit: string;
  };
  nearby_mandis: MandiPriceEntry[];
  price_series: PricePoint[];
  recommendation: {
    action: "sell_now" | "hold" | "monitor";
    title: string;
    reason: string;
    best_market: string;
    best_market_price: number;
    expected_change_pct: number;
    confidence: number;
  };
  disclaimer: string;
};

function formatINR(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

function formatShortDate(isoDate: string) {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function MandiPage() {
  const { t, language } = useLanguage();
  const { activeCrop, loadingCrops } = useActiveCrop();

  const [data, setData] = useState<MandiIntelligence | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [profileState, setProfileState] = useState<string>("");
  const [district, setDistrict] = useState<string>("");

  // Quick "Money in Hand" Calculator state
  const [quantityQtl, setQuantityQtl] = useState<string>("20");
  const [transportCost, setTransportCost] = useState<string>("1000");

  const activeCropName = activeCrop?.crop_name;

  const fetchForActiveCrop = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const params: Record<string, string> = {};
      if (activeCropName) params.commodity = activeCropName;
      if (profileState) params.state = profileState;
      if (district) params.district = district;

      const res = await api.get<MandiIntelligence>("/mandi/prices", { params });
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch mandi prices:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [activeCropName, profileState, district]);

  useEffect(() => {
    api
      .get<{ state?: string; district?: string }>("/users/profile")
      .then((res) => {
        if (res.data?.state) setProfileState(res.data.state);
        if (res.data?.district) setDistrict(res.data.district);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (loadingCrops) return;
    let alive = true;

    (async () => {
      setLoading(true);
      try {
        const params: Record<string, string> = {};
        if (activeCrop?.crop_name) params.commodity = activeCrop.crop_name;
        if (profileState) params.state = profileState;
        if (district) params.district = district;

        const res = await api.get<MandiIntelligence>("/mandi/prices", { params });
        if (!alive) return;
        setData(res.data);
        setError(false);
      } catch (err) {
        console.error("Failed to fetch mandi prices:", err);
        if (alive) setError(true);
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [activeCrop?.id, activeCrop?.crop_name, loadingCrops, profileState, district]);

  const chartData = useMemo(() => {
    if (!data) return null;

    const series = data.price_series;
    const labels = series.map((p) => formatShortDate(p.date));
    const lastHistIdx = series.reduce(
      (acc, pt, idx) => (!pt.is_forecast ? idx : acc),
      -1
    );

    const historicalValues = series.map((p) => (!p.is_forecast ? p.modal_price : null));
    const forecastValues = series.map((p, idx) => {
      if (p.is_forecast) return p.modal_price;
      if (idx === lastHistIdx) return p.modal_price;
      return null;
    });

    const datasets = [
      {
        label: t("mandi.past14Days", "Past 14 Days"),
        data: historicalValues,
        borderColor: "#16a34a",
        backgroundColor: "rgba(22, 163, 74, 0.10)",
        fill: true,
        tension: 0.35,
        pointRadius: 3,
        pointHoverRadius: 5,
        borderWidth: 2.5,
      },
      {
        label: t("mandi.next5Days", "Next 5 Days (Expected)"),
        data: forecastValues,
        borderColor: "#4b5563",
        backgroundColor: "rgba(75, 85, 99, 0.08)",
        borderDash: [6, 5],
        fill: false,
        tension: 0.35,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
      },
    ];

    if (data.msp_per_quintal) {
      const mspVal = data.msp_per_quintal;
      datasets.push({
        label: `${t("mandi.msp", "Govt. MSP")} (${formatINR(mspVal)})`,
        data: series.map(() => mspVal),
        borderColor: "#15803d",
        backgroundColor: "rgba(21, 128, 61, 0.06)",
        borderDash: [3, 4],
        fill: false,
        tension: 0,
        pointRadius: 0,
        pointHoverRadius: 0,
        borderWidth: 1.5,
      });
    }

    return { labels, datasets };
  }, [data, t]);

  const chartOptions: ChartOptions<"line"> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          labels: { usePointStyle: true, boxWidth: 8, font: { size: 12, weight: 600 } },
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const val = ctx.parsed.y;
              if (val == null) return "";
              return `${ctx.dataset.label}: ${formatINR(val)}/qtl`;
            },
          },
        },
      },
      scales: {
        y: {
          grid: { color: "rgba(0,0,0,0.05)" },
          ticks: {
            callback: (val) => `₹${Number(val).toLocaleString("en-IN")}`,
            font: { size: 11 },
          },
        },
        x: {
          grid: { display: false },
          ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8, font: { size: 11 } },
        },
      },
    }),
    []
  );

  // Compute Money in Hand across Top 5 nearby mandis: Quantity × Modal Price − Transport
  const calculatedMandis = useMemo(() => {
    if (!data) return [];
    const qty = Math.max(0, Number(quantityQtl) || 0);
    const transport = Math.max(0, Number(transportCost) || 0);

    const rows = data.nearby_mandis.slice(0, 5).map((m) => {
      const gross = qty * m.modal_price;
      const net = gross - transport;
      return {
        ...m,
        transport,
        gross,
        net,
      };
    });

    const maxNet = rows.length ? Math.max(...rows.map((r) => r.net)) : 0;
    const localRow = rows.find((r) => r.is_local) || rows[rows.length - 1];
    const localNet = localRow ? localRow.net : 0;

    return rows.map((r) => ({
      ...r,
      isBestNetCash: rows.length > 1 && r.net === maxNet,
      netDiffVsLocal: r.net - localNet,
    }));
  }, [data, quantityQtl, transportCost]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mb-4" />
        <p className="text-sm font-medium text-gray-500">
          {t("mandi.loading", "Loading mandi prices and market trends...")}
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <Card className="max-w-md p-6 text-center">
          <AlertTriangle className="mx-auto mb-3 text-red-500" size={32} />
          <h2 className="font-semibold text-gray-900">
            {t("mandi.error", "Unable to load mandi prices right now.")}
          </h2>
          <Button
            className="mt-4 bg-green-600 hover:bg-green-700"
            onClick={() => void fetchForActiveCrop()}
          >
            {t("mandi.retry", "Try Again")}
          </Button>
        </Card>
      </div>
    );
  }

  const { summary, recommendation } = data;
  const dailyChangeInr = Math.round(summary.daily_change_inr ?? 0);
  const spreadRatio =
    summary.modal_price > 0
      ? (summary.max_price - summary.min_price) / summary.modal_price
      : 0;
  const isWideSpread = spreadRatio >= 0.1;

  const verdictType =
    recommendation.action === "hold"
      ? "hold"
      : recommendation.action === "sell_now"
      ? "sell"
      : "wait";

  const verdictConfig =
    verdictType === "sell"
      ? {
          label: t("mandi.action.sell_badge", "Sell Now"),
          badgeClass: "bg-green-600 text-white",
          summaryText: t(
            "mandi.verdictSellHint",
            "Prices may dip over the next few days — selling now gives a strong rate."
          ),
          Icon: CheckCircle2,
        }
      : verdictType === "hold"
      ? {
          label: t("mandi.action.hold_badge", "Hold"),
          badgeClass: "bg-green-800 text-white",
          summaryText: t(
            "mandi.verdictHoldHint",
            "Prices are climbing — waiting a bit can get you a higher rate."
          ),
          Icon: Clock,
        }
      : {
          label: t("mandi.action.wait_badge", "Wait 2–3 Days"),
          badgeClass: "bg-amber-100 text-amber-900 border border-amber-300",
          summaryText: t(
            "mandi.verdictWaitHint",
            "Rates are steady — check nearby mandi bids before loading your tractor."
          ),
          Icon: Eye,
        };

  const VerdictIcon = verdictConfig.Icon;

  const TrendIcon =
    summary.trend_direction === "up"
      ? TrendingUp
      : summary.trend_direction === "down"
      ? TrendingDown
      : Minus;

  const trendPillClass =
    summary.trend_direction === "up"
      ? "bg-green-50 text-green-700 border-green-200"
      : summary.trend_direction === "down"
      ? "bg-red-50 text-red-600 border-red-200"
      : "bg-gray-100 text-gray-700 border-gray-200";

  const msp = data.msp_per_quintal;
  const mspDiff = msp ? Math.round(summary.modal_price - msp) : null;
  const mspBarPct = msp
    ? Math.max(15, Math.min(100, Math.round((summary.modal_price / (msp * 1.25)) * 100)))
    : 0;
  const mspMarkerPct = msp ? Math.round((msp / (msp * 1.25)) * 100) : 0;

  return (
    <div className="w-full px-4 py-4 md:px-6 md:py-5 space-y-5">
      {/* Clean Header scoped to active crop tab */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <IndianRupee className="text-green-600" size={26} />
            {translateCropLabel(data.commodity, language)} ·{" "}
            {t("mandi.title", "Mandi Prices")}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {data.state}
            {data.district ? ` (${data.district})` : ""} ·{" "}
            {t("mandi.simpleSubtitle", "Today's real rate, sell timing, and profit calculator.")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-full font-semibold border bg-white border-gray-200 text-gray-700">
            {data.source === "agmarknet_live"
              ? t("mandi.liveToday", "Live Today")
              : t("mandi.updatedToday", "Updated Today")}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 font-medium inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-green-600" />
            {formatShortDate(data.last_updated)}
          </span>
        </div>
      </div>

      {/* Q1 & Q2 SIDE BY SIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 1. "What is the real rate today?" (Core Price Card) */}
        <Card className="lg:col-span-5 p-5 md:p-6 bg-white border border-gray-200 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-3">
              {t("mandi.q1Title", "1. What is the real rate today?")}
            </p>

            {/* Primary Mandi Location */}
            <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-1">
              <MapPin size={15} className="text-green-600 shrink-0" />
              <span>{summary.primary_market}</span>
            </div>

            <p className="text-xs text-gray-500 mb-3">
              {t("mandi.commonRate", "Most common selling rate today")}
            </p>

            {/* Largest Modal Price + Clear Yesterday Comparison */}
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                {formatINR(summary.modal_price)}
              </span>
              <span className="text-base font-semibold text-gray-500">
                {t("mandi.perQuintal", "/quintal")}
              </span>
            </div>

            <div className="mt-3">
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${
                  dailyChangeInr > 0
                    ? "bg-green-50 text-green-700 border-green-200"
                    : dailyChangeInr < 0
                    ? "bg-red-50 text-red-600 border-red-200"
                    : "bg-gray-100 text-gray-700 border-gray-200"
                }`}
              >
                {dailyChangeInr > 0 ? "▲" : dailyChangeInr < 0 ? "▼" : "•"}{" "}
                {dailyChangeInr > 0
                  ? `${formatINR(dailyChangeInr)} ${t("mandi.moreThanYest", "higher than yesterday")}`
                  : dailyChangeInr < 0
                  ? `${formatINR(Math.abs(dailyChangeInr))} ${t("mandi.lessThanYest", "lower than yesterday")}`
                  : t("mandi.noChange", "Same as yesterday")}
              </span>
            </div>

            {/* Min - Max Range in simple terms */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {t("mandi.lowestToday", "Lowest Today")}
                </div>
                <div className="text-lg font-extrabold text-gray-900 mt-0.5">
                  {formatINR(summary.min_price)}
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 border border-gray-100 p-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {t("mandi.highestToday", "Highest Today")}
                </div>
                <div className="text-lg font-extrabold text-gray-900 mt-0.5">
                  {formatINR(summary.max_price)}
                </div>
              </div>
            </div>

            {isWideSpread && (
              <p className="mt-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 leading-relaxed">
                {t(
                  "mandi.qualitySpreadNote",
                  "Big gap today — cleaner, drier grain is getting the higher rate."
                )}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
            <span>
              {t("mandi.varietyLabel", "Variety")}:{" "}
              <strong className="text-gray-900">{summary.variety || "FAQ"}</strong>
            </span>
            <span>
              {t("mandi.reportedOn", "Reported")}:{" "}
              <strong className="text-gray-900">{formatShortDate(data.last_updated)}</strong>
            </span>
          </div>
        </Card>

        {/* 2. "Should I sell today or wait?" (Verdict + MSP Bar + Forecast Chart) */}
        <Card className="lg:col-span-7 p-5 md:p-6 bg-white border border-gray-200 flex flex-col gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-2">
              {t("mandi.q2Title", "2. Should I sell today or wait?")}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-extrabold px-4 py-1.5 rounded-full ${verdictConfig.badgeClass}`}
              >
                <VerdictIcon size={16} />
                {verdictConfig.label}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${trendPillClass}`}
              >
                <TrendIcon size={14} />
                {recommendation.expected_change_pct > 0 ? "+" : ""}
                {recommendation.expected_change_pct}% {t("mandi.inNext5Days", "in next 5 days")}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-700 mt-2 leading-relaxed">
              {verdictConfig.summaryText}
            </p>
          </div>

          {/* MSP Benchmark Bar */}
          <div className="rounded-xl bg-gray-50 border border-gray-100 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
              <span className="font-bold text-gray-700">
                {t("mandi.msp", "Govt. Minimum Price (MSP)")}{" "}
                {msp ? `· ${formatINR(msp)}/qtl` : ""}
              </span>
              {msp && mspDiff !== null ? (
                <span
                  className={`font-extrabold ${
                    mspDiff > 0
                      ? "text-green-700"
                      : mspDiff < 0
                      ? "text-red-600"
                      : "text-gray-800"
                  }`}
                >
                  {mspDiff > 0
                    ? `${formatINR(mspDiff)} ${t("mandi.aboveMsp", "above MSP")}`
                    : mspDiff < 0
                    ? `${formatINR(Math.abs(mspDiff))} ${t(
                        "mandi.belowMspCheck",
                        "below MSP — check nearest govt. procurement center"
                      )}`
                    : t("mandi.atMsp", "Equal to Govt. MSP")}
                </span>
              ) : (
                <span className="font-semibold text-gray-600">
                  {t("mandi.marketLed", "No fixed govt. MSP — rate depends on market demand")}
                </span>
              )}
            </div>

            {msp && (
              <div className="relative h-2.5 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    mspDiff !== null && mspDiff < 0 ? "bg-red-500" : "bg-green-600"
                  }`}
                  style={{ width: `${mspBarPct}%` }}
                />
                <div
                  title={`MSP ₹${msp}`}
                  className="absolute top-0 bottom-0 w-0.5 bg-gray-900"
                  style={{ left: `${mspMarkerPct}%` }}
                />
              </div>
            )}
          </div>

          {/* 14-Day History + 5-Day Forecast Chart */}
          <div className="h-56 md:h-64 w-full">
            {chartData && <Line data={chartData} options={chartOptions} />}
          </div>
        </Card>
      </div>

      {/* 3. "Which mandi gives me the most money in hand?" (Calculator + Top 3-5 Mandis) */}
      <Card className="p-5 md:p-6 bg-white border border-gray-200 space-y-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
            {t("mandi.q3Title", "3. Which mandi gives me the most money in hand?")}
          </p>
          <h2 className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-2">
            <Calculator size={20} className="text-green-600" />
            {t("mandi.calcTitle", 'Quick "Money in Hand" Calculator')}
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5">
            {t(
              "mandi.calcSub",
              "Enter how many quintals you want to sell and your transport cost to see your final cash."
            )}
          </p>
        </div>

        {/* Simple 2-input Calculator */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-gray-50 border border-gray-200 p-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
              <Scale size={14} className="text-green-600" />
              {t("mandi.qtyLabel", "How much crop to sell? (Quintals)")}
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={quantityQtl}
              onChange={(e) => setQuantityQtl(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base font-bold text-gray-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["10", "20", "50", "100"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantityQtl(preset)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    quantityQtl === preset
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {preset} qtl
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
              <Truck size={14} className="text-green-600" />
              {t("mandi.transportLabel", "Approx. Transport Cost (₹)")}
            </label>
            <input
              type="number"
              min="0"
              step="100"
              value={transportCost}
              onChange={(e) => setTransportCost(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-base font-bold text-gray-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["500", "1000", "2000", "3000"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTransportCost(preset)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    transportCost === preset
                      ? "bg-green-600 text-white border-green-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  ₹{preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Top 3-5 Nearby Mandis Easy Cards */}
        <div className="space-y-3">
          {calculatedMandis.map((m, idx) => (
            <div
              key={`${m.market}-${idx}`}
              className={`rounded-2xl border p-4 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                m.isBestNetCash
                  ? "border-green-400 bg-green-50/40"
                  : "border-gray-200 bg-white hover:bg-gray-50/70"
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-base text-gray-900">{m.market}</span>
                  {m.isBestNetCash && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-green-600 text-white">
                      <Award size={11} />
                      {t("mandi.bestCashTag", "Highest Cash in Hand")}
                    </span>
                  )}
                  {m.is_local && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                      {t("mandi.localTag", "Your Area")}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {m.district}, {m.state} · {t("mandi.rateToday", "Rate")}:{" "}
                  <strong className="text-gray-800">{formatINR(m.modal_price)}/qtl</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between md:justify-end gap-5 shrink-0">
                <div className="text-left md:text-right text-xs text-gray-600">
                  <div>
                    {t("mandi.totalSale", "Crop Value")}:{" "}
                    <strong className="text-gray-800">{formatINR(m.gross)}</strong>
                  </div>
                  <div>
                    {t("mandi.transportCost", "Transport")}:{" "}
                    <strong className="text-gray-800">−{formatINR(m.transport)}</strong>
                  </div>
                </div>

                <div className="text-right min-w-[140px] pl-3 border-l border-gray-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-green-700">
                    {t("mandi.moneyInHand", "Money in Hand")}
                  </div>
                  <div className="text-xl font-extrabold text-gray-900">
                    {formatINR(Math.max(0, m.net))}
                  </div>
                  {!m.is_local && m.netDiffVsLocal > 0 && (
                    <div className="text-[11px] font-bold text-green-700">
                      +{formatINR(m.netDiffVsLocal)} {t("mandi.vsLocal", "more than your area")}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex items-start gap-2.5 text-xs text-gray-500 bg-white border border-gray-200 rounded-2xl p-4">
        <Info size={16} className="shrink-0 mt-0.5 text-gray-400" />
        <p>{data.disclaimer}</p>
      </div>
    </div>
  );
}
