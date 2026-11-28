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
  RefreshCw,
  Clock,
  CheckCircle2,
  Eye,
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
    seven_day_change_pct: number;
    trend_direction: "up" | "down" | "stable";
    primary_market: string;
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
  available_commodities: string[];
  available_states: string[];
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
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const [selectedCommodity, setSelectedCommodity] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [profileState, setProfileState] = useState<string>("");
  const [district, setDistrict] = useState<string>("");

  const loadMandiPrices = useCallback(
    async (commodity?: string, state?: string, dist?: string, isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(false);

      try {
        const params: Record<string, string> = {};
        if (commodity) params.commodity = commodity;
        if (state) params.state = state;
        if (dist) params.district = dist;

        const res = await api.get<MandiIntelligence>("/mandi/prices", { params });
        setData(res.data);
        setSelectedCommodity(res.data.commodity);
        setSelectedState(res.data.state);
      } catch (err) {
        console.error("Failed to fetch mandi prices:", err);
        setError(true);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    api
      .get<{ state?: string; district?: string }>("/users/profile")
      .then((res) => {
        if (res.data?.state) setProfileState(res.data.state);
        if (res.data?.district) setDistrict(res.data.district);
      })
      .catch(() => null);
  }, []);

  // Automatically sync Mandi commodity when the farmer switches the top active crop tab!
  useEffect(() => {
    if (loadingCrops) return;
    let alive = true;
    const targetCommodity = activeCrop?.crop_name || undefined;
    const targetState = selectedState || profileState || undefined;

    (async () => {
      try {
        const params: Record<string, string> = {};
        if (targetCommodity) params.commodity = targetCommodity;
        if (targetState) params.state = targetState;
        if (district) params.district = district;

        const res = await api.get<MandiIntelligence>("/mandi/prices", { params });
        if (!alive) return;
        setData(res.data);
        setSelectedCommodity(res.data.commodity);
        setSelectedState(res.data.state);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCrop?.id, activeCrop?.crop_name, loadingCrops, profileState]);

  const handleCommodityChange = (commodity: string) => {
    setSelectedCommodity(commodity);
    void loadMandiPrices(commodity, selectedState, district, true);
  };

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    void loadMandiPrices(selectedCommodity, state, "", true);
  };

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
        label: t("mandi.historical", "Historical Price (₹/qtl)"),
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
        label: t("mandi.forecast", "5-Day Forecast (₹/qtl)"),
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
            onClick={() => void loadMandiPrices(selectedCommodity, selectedState, district)}
          >
            {t("mandi.retry", "Try Again")}
          </Button>
        </Card>
      </div>
    );
  }

  const { summary, recommendation } = data;
  const TrendIcon =
    summary.trend_direction === "up"
      ? TrendingUp
      : summary.trend_direction === "down"
      ? TrendingDown
      : Minus;

  const trendBadgeColor =
    summary.trend_direction === "up"
      ? "bg-green-50 text-green-700 border-green-200"
      : summary.trend_direction === "down"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-gray-100 text-gray-700 border-gray-200";

  const recLabel =
    recommendation.action === "hold"
      ? t("mandi.action.hold", "Hold Briefly")
      : recommendation.action === "sell_now"
      ? t("mandi.action.sell_now", "Good Time to Sell")
      : t("mandi.action.monitor", "Monitor & Compare");

  const RecIcon =
    recommendation.action === "hold"
      ? Clock
      : recommendation.action === "sell_now"
      ? CheckCircle2
      : Eye;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <IndianRupee className="text-green-600" size={26} />
            {t("mandi.title", "Mandi Prices & Trends")}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {t(
              "mandi.subtitle",
              "Track live regional APMC rates, compare nearby mandis, and view 5-day price trends."
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-full font-semibold border bg-white border-gray-200 text-gray-700">
            {data.source === "agmarknet_live"
              ? t("mandi.liveSource", "Live Agmarknet Feed")
              : t("mandi.benchmarkSource", "Agmarknet Regional Benchmark")}
          </span>
          <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-500 font-medium">
            {t("mandi.updated", "Updated")}: {formatShortDate(data.last_updated)}
          </span>
          {refreshing && <RefreshCw size={16} className="animate-spin text-green-600 ml-1" />}
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 md:p-5 bg-white border border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
              {t("mandi.crop", "Commodity")}
            </label>
            <select
              value={selectedCommodity}
              onChange={(e) => handleCommodityChange(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {data.available_commodities.map((c) => (
                <option key={c} value={c}>
                  {translateCropLabel(c, language)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
              {t("mandi.state", "State")}
            </label>
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {data.available_states.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Summary KPI Cards (Consistent White/Neutral Surface Palette) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 bg-white border border-gray-200 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">
            <span>{t("mandi.modalPrice", "Current Modal Price")}</span>
            <MapPin size={16} className="text-green-600" />
          </div>
          <div className="text-3xl font-extrabold text-gray-900 tracking-tight">
            {formatINR(summary.modal_price)}
            <span className="text-sm font-semibold text-gray-500 ml-1">/qtl</span>
          </div>
          <div className="mt-3 text-xs text-gray-600 font-medium flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
            <span>{summary.primary_market}</span>
            <span className="font-semibold text-gray-800">
              {formatINR(summary.min_price)} – {formatINR(summary.max_price)}
            </span>
          </div>
        </Card>

        <Card className="p-5 bg-white border border-gray-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {t("mandi.fiveDayOutlook", "5-Day Trend Outlook")}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${trendBadgeColor}`}
            >
              <TrendIcon size={14} />
              {recommendation.expected_change_pct > 0 ? "+" : ""}
              {recommendation.expected_change_pct}%
            </span>
          </div>
          <div className="my-3 flex items-baseline gap-3">
            <div className="text-2xl font-extrabold text-gray-900">
              {summary.seven_day_change_pct > 0 ? "+" : ""}
              {summary.seven_day_change_pct}%
            </div>
            <span className="text-xs font-medium text-gray-500">
              {t("mandi.sevenDay", "7-Day Change")}
            </span>
          </div>
          <div className="text-xs font-semibold text-gray-600 flex items-center justify-between pt-2 border-t border-gray-100">
            <span>{t("mandi.msp", "Govt. MSP")}</span>
            <span className="text-green-700 font-bold">
              {data.msp_per_quintal
                ? `${formatINR(data.msp_per_quintal)}/qtl`
                : t("mandi.marketLed", "Market-led")}
            </span>
          </div>
        </Card>

        <Card className="p-5 bg-white border border-gray-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {t("mandi.bestMarket", "Best Paying Mandi")}
            </span>
            <Award size={18} className="text-green-600" />
          </div>
          <div className="my-2">
            <div className="text-lg font-extrabold text-gray-900 leading-snug">
              {recommendation.best_market}
            </div>
            <div className="text-2xl font-extrabold text-green-700 mt-1">
              {formatINR(recommendation.best_market_price)}
              <span className="text-xs font-semibold text-gray-500 ml-1">/qtl</span>
            </div>
          </div>
          <div className="text-xs text-gray-500 font-medium pt-2 border-t border-gray-100">
            {t("mandi.regionalAvg", "Regional avg")}:{" "}
            <span className="font-bold text-gray-700">{formatINR(summary.avg_market_price)}/qtl</span>
          </div>
        </Card>
      </div>

      {/* Sell Recommendation Banner */}
      <Card className="p-5 bg-white border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
            <RecIcon size={22} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-green-600 text-white">
                {recLabel}
              </span>
              <span className="text-xs font-semibold text-gray-500">
                {t("mandi.confidence", "Confidence")}: {Math.round(recommendation.confidence * 100)}%
              </span>
            </div>
            <h2 className="text-lg font-bold text-gray-900">{recommendation.title}</h2>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">{recommendation.reason}</p>
          </div>
        </div>
      </Card>

      {/* Chart */}
      <Card className="p-5 md:p-6 bg-white border border-gray-200">
        <div className="mb-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-900">
            {t("mandi.chartTitle", "14-Day History & 5-Day Price Prediction")}
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5">
            {t(
              "mandi.chartSubtitle",
              "Solid line shows recent market trend; dashed line shows projected 5-day momentum (₹/Quintal)."
            )}
          </p>
        </div>
        <div className="h-64 md:h-80 w-full">
          {chartData && <Line data={chartData} options={chartOptions} />}
        </div>
      </Card>

      {/* Nearby & State Mandis */}
      <Card className="p-5 md:p-6 bg-white border border-gray-200">
        <div className="mb-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-900">
            {t("mandi.nearbyTitle", "Nearby & State Mandi Comparison")}
          </h2>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5">
            {t(
              "mandi.nearbySubtitle",
              "Compare today's modal prices across regional APMC markets to pick the best selling spot."
            )}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500">
                <th className="py-3 pr-4">{t("mandi.market", "Market / District")}</th>
                <th className="py-3 px-4 hidden sm:table-cell">{t("mandi.variety", "Variety")}</th>
                <th className="py-3 px-4">{t("mandi.range", "Min – Max")}</th>
                <th className="py-3 px-4">{t("mandi.modalPrice", "Modal Price")}</th>
                <th className="py-3 pl-4 text-right">{t("mandi.vsAvg", "vs. Avg")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {data.nearby_mandis.map((m, idx) => (
                <tr key={`${m.market}-${idx}`} className="hover:bg-gray-50/80 transition-colors">
                  <td className="py-3.5 pr-4">
                    <div className="font-bold text-gray-900 flex flex-wrap items-center gap-2">
                      <span>{m.market}</span>
                      {idx === 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                          {t("mandi.bestTag", "Top Price")}
                        </span>
                      )}
                      {m.is_local && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                          {t("mandi.localTag", "Your District")}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {m.district}, {m.state}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-gray-600 hidden sm:table-cell">{m.variety}</td>
                  <td className="py-3.5 px-4 text-gray-600 font-medium whitespace-nowrap">
                    {formatINR(m.min_price)} – {formatINR(m.max_price)}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-gray-900 whitespace-nowrap">
                    {formatINR(m.modal_price)}
                    <span className="text-xs font-normal text-gray-500">/qtl</span>
                  </td>
                  <td className="py-3.5 pl-4 text-right font-bold whitespace-nowrap">
                    <span
                      className={
                        m.diff_from_avg > 0
                          ? "text-green-600"
                          : m.diff_from_avg < 0
                          ? "text-red-500"
                          : "text-gray-500"
                      }
                    >
                      {m.diff_from_avg > 0 ? "+" : ""}
                      {formatINR(m.diff_from_avg)} ({m.diff_pct > 0 ? "+" : ""}
                      {m.diff_pct}%)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex items-start gap-2.5 text-xs text-gray-500 bg-white border border-gray-200 rounded-2xl p-4">
        <Info size={16} className="shrink-0 mt-0.5 text-gray-400" />
        <p>{data.disclaimer}</p>
      </div>
    </div>
  );
}
