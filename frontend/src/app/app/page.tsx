"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  CloudSun,
  CloudRain,
  Wind,
  ArrowRight,
  Droplets,
  FlaskConical,
  IndianRupee,
  Landmark,
  TrendingUp,
  TrendingDown,
  Minus,
  Sprout,
  Plus,
  CheckCircle2,
} from "lucide-react";
import api from "@/lib/api";
import {
  useLanguage,
  translateCropLabel,
  translateStageLabel,
} from "@/lib/LanguageContext";
import { useActiveCrop } from "@/lib/ActiveCropContext";

interface FarmerProfile {
  name?: string;
  state?: string;
  district?: string;
  village?: string;
}

interface WeatherDaily {
  date: string;
  temperature_max_c: number | null;
  temperature_min_c: number | null;
  precipitation_mm: number;
  precipitation_probability_max_pct: number;
  wind_speed_max_kmh: number | null;
  wind_gust_max_kmh: number | null;
}

interface WeatherData {
  daily_forecast?: WeatherDaily[];
}

interface FertilizerCardData {
  title: string;
  fieldTotal: string;
  stageWindow: string;
  tip: string;
  badge: string;
  hasRainAlert?: boolean;
}

interface IrrigationCardData {
  decisionLabel: string;
  timingLine: string;
  reasonLine: string;
  stagePriority: string;
  rainAdjusted?: boolean;
}

interface MandiCardData {
  commodity: string;
  modalPrice: number;
  minPrice: number;
  maxPrice: number;
  msp: number | null;
  bestMarket: string;
  bestMarketPrice: number;
  action: "sell_now" | "hold" | "monitor";
  reason: string;
  isLive: boolean;
  changePct: number;
  direction: "up" | "down" | "stable";
}

interface SchemesCardData {
  eligibleCount: number;
  highlightName: string;
  highlightBenefit: string;
  nextStep: string;
  deadlineLabel: string;
}

export default function Dashboard() {
  const { t, language } = useLanguage();
  const { activeCrop, crops, loadingCrops, openAddCropModal } = useActiveCrop();

  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [fertilizer, setFertilizer] = useState<FertilizerCardData | null>(null);
  const [irrigation, setIrrigation] = useState<IrrigationCardData | null>(null);
  const [mandi, setMandi] = useState<MandiCardData | null>(null);
  const [schemes, setSchemes] = useState<SchemesCardData | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    api
      .get<FarmerProfile>("/users/profile")
      .then((res) => setProfile(res.data))
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (loadingCrops) return;
    let cancelled = false;

    async function loadCropDashboard() {
      setLoadingInsights(true);

      const cropName = activeCrop?.crop_name || "Wheat";
      const cropStage = activeCrop?.stage_name || "Vegetative";
      const lat = activeCrop?.latitude ?? 28.6139;
      const lon = activeCrop?.longitude ?? 77.209;
      const farmId = activeCrop?.farm_id;

      const weatherPromise = api
        .get<WeatherData>("/weather/intelligence", {
          params: {
            latitude: lat,
            longitude: lon,
            crop: cropName,
            crop_stage: cropStage,
          },
        })
        .then((r) => r.data)
        .catch(() => null);

      const fertilizerPromise = (async (): Promise<FertilizerCardData | null> => {
        try {
          const insightsRes = await api.get("/crop-insights/fertilizer", {
            params: activeCrop?.id ? { crop_id: activeCrop.id } : { crop_name: cropName },
          });
          const nextRec = insightsRes.data?.next_recommendation;
          const rainWarning = insightsRes.data?.rain_warning as string | null;
          if (nextRec?.product) {
            const doseKg = Number(nextRec.dose_per_acre_kg || 0);
            const totalKg = Number(nextRec.total_dose_kg || 0);
            const stageText = nextRec.stage || translateStageLabel(cropStage, language);
            const windowText = nextRec.due_window || "";
            return {
              title: nextRec.product,
              fieldTotal:
                doseKg > 0
                  ? `${doseKg} kg/ac · ${totalKg > 0 ? totalKg : doseKg} kg ${t("dash.total", "total")}`
                  : translateStageLabel(cropStage, language),
              stageWindow: windowText ? `${stageText} (${windowText})` : stageText,
              tip: rainWarning || nextRec.note || "",
              badge: nextRec.status_label || "Scheduled",
              hasRainAlert: Boolean(rainWarning),
            };
          }
        } catch {
          // Fall back to PAU/ICAR farm endpoint below
        }

        if (farmId) {
          try {
            const res = await api.get(`/fertilizer/${farmId}`);
            const rec = res.data?.fertilizer_recommendation;
            const products = rec?.fertilizer_products_per_acre || {};
            const productLabelMap: Record<string, string> = {
              urea_kg_per_acre: "Urea",
              dap_alternative_kg_per_acre: "DAP",
              ssp_alternative_kg_per_acre: "SSP",
              mop_if_low_k_kg_per_acre: "MOP",
            };
            const productEntries = Object.entries(products).filter(
              ([, v]) => v !== null && v !== undefined && Number(v) > 0
            );
            const ureaEntry =
              productEntries.find(([k]) => k.includes("urea")) || productEntries[0];
            const nVal = rec?.nutrients_kg_per_acre?.N;

            const cleanProductName = ureaEntry
              ? productLabelMap[ureaEntry[0]] ||
                ureaEntry[0]
                  .replace(/_kg_per_acre|_alternative|_if_low_k/g, "")
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase())
              : null;

            return {
              title: cleanProductName || (nVal ? "Nitrogen" : `${translateCropLabel(cropName, language)} NPK`),
              fieldTotal: ureaEntry
                ? `${ureaEntry[1]} kg/ac`
                : nVal
                ? `${nVal} kg/ac`
                : translateStageLabel(cropStage, language),
              stageWindow: translateStageLabel(cropStage, language),
              tip: rec?.message || "",
              badge: "Baseline",
            };
          } catch {
            return null;
          }
        }
        return null;
      })();

      const irrigationPromise = (async (): Promise<IrrigationCardData | null> => {
        if (farmId) {
          try {
            const res = await api.get(`/irrigation/${farmId}`);
            const rec = res.data?.recommendation;
            const dateStr = rec?.recommended_date || rec?.next_check_date;
            const daysDue = rec?.days_until_due;
            const dueTiming = dateStr
              ? `${t("dash.nextDue", "Next")}: ${dateStr}${typeof daysDue === "number" && daysDue > 0 ? ` (${daysDue}d)` : ""}`
              : translateStageLabel(cropStage, language);
            return {
              decisionLabel: rec?.decision_label || "Check Moisture",
              timingLine: dueTiming,
              reasonLine: rec?.reason || "",
              stagePriority: rec?.stage_priority || "Normal",
              rainAdjusted: Boolean(rec?.rain_expected_soon || res.data?.weather_adjustment?.rain_expected_soon),
            };
          } catch {
            // Fallback to crop-insights endpoint
          }
        }
        try {
          const fallback = await api.get("/crop-insights/irrigation", {
            params: activeCrop?.id ? { crop_id: activeCrop.id } : { crop_name: cropName },
          });
          return {
            decisionLabel: fallback.data?.decision || "Monitor Moisture",
            timingLine: fallback.data?.recommended_water
              ? `${fallback.data.recommended_water} · ${fallback.data?.timing || ""}`.replace(/\s*·\s*$/, "")
              : fallback.data?.timing || "Check topsoil",
            reasonLine: fallback.data?.reason || "",
            stagePriority: fallback.data?.should_irrigate ? "High" : "Normal",
          };
        } catch {
          return null;
        }
      })();

      const mandiPromise = api
        .get("/mandi/prices", {
          params: {
            commodity: cropName,
            state: profile?.state || undefined,
            district: profile?.district || undefined,
          },
        })
        .then((res): MandiCardData => ({
          commodity: res.data.commodity,
          modalPrice: res.data.summary.modal_price,
          minPrice: res.data.summary.min_price,
          maxPrice: res.data.summary.max_price,
          msp: res.data.msp_per_quintal ?? null,
          bestMarket: res.data.recommendation?.best_market || res.data.summary.primary_market,
          bestMarketPrice: res.data.recommendation?.best_market_price || res.data.summary.modal_price,
          action: res.data.recommendation?.action || "monitor",
          reason: res.data.recommendation?.title || res.data.recommendation?.reason || "",
          isLive: res.data.source === "agmarknet_live",
          changePct: res.data.recommendation.expected_change_pct,
          direction: res.data.summary.trend_direction,
        }))
        .catch(() => null);

      const schemesPromise = api
        .get("/schemes/recommendations")
        .then((res): SchemesCardData => {
          const recommended = res.data?.recommended || [];
          const topPicks = res.data?.analysis?.top_picks || [];
          const deadlines = res.data?.analysis?.upcoming_deadlines || [];
          const cropLower = cropName.toLowerCase();
          const cropSpecific =
            topPicks.find((p: { why?: string[] }) =>
              (p.why || []).some((w) => w.toLowerCase().includes(cropLower))
            ) || topPicks[0];
          const firstScheme = cropSpecific || recommended[0];
          const nextDeadline = deadlines[0]?.label || firstScheme?.deadline || "";

          return {
            eligibleCount: recommended.length || topPicks.length || 0,
            highlightName:
              firstScheme?.short_name || firstScheme?.name || "PM-KISAN",
            highlightBenefit:
              firstScheme?.benefit ||
              firstScheme?.benefit_headline ||
              t("dash.schemesEmpty", "Check farmer schemes"),
            nextStep: firstScheme?.next_step || firstScheme?.why?.[0] || "",
            deadlineLabel: typeof nextDeadline === "string" ? nextDeadline : "",
          };
        })
        .catch(async () => {
          try {
            const fb = await api.get("/crop-insights/schemes", {
              params: activeCrop?.id ? { crop_id: activeCrop.id } : { crop_name: cropName },
            });
            return {
              eligibleCount: fb.data?.eligible_count || 0,
              highlightName: fb.data?.highlighted_scheme?.name || "PM-KISAN",
              highlightBenefit:
                fb.data?.highlighted_scheme?.short_benefit ||
                t("dash.schemesEmpty", "Check farmer schemes"),
              nextStep: "",
              deadlineLabel: "",
            };
          } catch {
            return null;
          }
        });

      const [wData, fData, iData, mData, sData] = await Promise.all([
        weatherPromise,
        fertilizerPromise,
        irrigationPromise,
        mandiPromise,
        schemesPromise,
      ]);

      if (cancelled) return;
      setWeather(wData);
      setFertilizer(fData);
      setIrrigation(iData);
      setMandi(mData);
      setSchemes(sData);
      setLoadingInsights(false);
    }

    void loadCropDashboard();
    return () => {
      cancelled = true;
    };
  }, [activeCrop, loadingCrops, profile?.state, profile?.district, language, t]);

  const today = weather?.daily_forecast?.[0];
  const tomorrow = weather?.daily_forecast?.[1];
  const tomorrowRainProb = tomorrow?.precipitation_probability_max_pct ?? 0;
  const tomorrowRainfall = tomorrow?.precipitation_mm ?? 0;
  const tomorrowWindGust = tomorrow?.wind_gust_max_kmh ?? 0;

  const hasTomorrowRain = tomorrowRainProb >= 40 || tomorrowRainfall >= 1;
  const strongWind = tomorrowWindGust >= 30;

  let weatherTitle = t("dash.weatherClear", "Clear Weather Expected");
  let weatherMessage = t(
    "dash.weatherClearDesc",
    "Good conditions for farming today and tomorrow."
  );
  let WeatherIcon = CloudSun;

  if (hasTomorrowRain) {
    weatherTitle = t("dash.weatherRain", "Rain Expected Tomorrow");
    weatherMessage = `${t("dash.weatherRainDesc", "Consider delaying irrigation due to expected rain.")} (${tomorrowRainProb}% · ${tomorrowRainfall} mm)`;
    WeatherIcon = CloudRain;
  } else if (strongWind) {
    weatherTitle = t("dash.weatherWind", "Strong Winds Tomorrow");
    weatherMessage = `${t("dash.weatherWindDesc", "Avoid spraying chemicals during high wind gusts.")} (${Math.round(tomorrowWindGust)} km/h)`;
    WeatherIcon = Wind;
  }

  return (
    <div className="flex-1 flex flex-col w-full px-3 py-3 md:px-5 md:py-4 gap-3.5">
      {/* Compact Welcome Line */}
      <h1 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight shrink-0">
        {profile?.name
          ? `${t("dash.welcome", "Welcome back")}, ${profile.name}`
          : t("dash.welcome", "Welcome back")}
      </h1>

      {/* 1. Crop Stage Progress Bar (Full Width, Single Line) */}
      {!loadingCrops && crops.length === 0 ? (
        <Card className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-gray-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
              <Sprout size={18} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">
                {t("dash.noCropsTitle", "No crops added yet")}
              </p>
              <p className="text-xs text-gray-500">
                {t("dash.noCropsDesc", "Add your first crop to view personalized insights.")}
              </p>
            </div>
          </div>
          <Button
            onClick={openAddCropModal}
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shrink-0"
          >
            <Plus size={15} className="mr-1" /> {t("dash.addCropBtn", "Add Crop")}
          </Button>
        </Card>
      ) : (
        <Card className="px-4 py-3 bg-white border border-gray-200 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-6 h-6 rounded-md bg-green-50 text-green-700 flex items-center justify-center">
                <Sprout size={14} />
              </span>
              <span className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                {activeCrop
                  ? `${translateStageLabel(activeCrop.stage_name, language)} • ${t("dash.day", "Day")} ${activeCrop.days_after_sowing}`
                  : "—"}
              </span>
            </div>

            <div
              className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden min-w-[60px]"
              role="progressbar"
              aria-valuenow={activeCrop?.progress_pct ?? 0}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-green-600 rounded-full transition-all duration-500"
                style={{ width: `${activeCrop?.progress_pct ?? 0}%` }}
              />
            </div>

            <span className="text-xs sm:text-sm font-extrabold text-green-700 tabular-nums whitespace-nowrap shrink-0">
              {activeCrop ? `${activeCrop.progress_pct}%` : "—"}
            </span>
          </div>
        </Card>
      )}

      {/* 2. Weather Intelligence Card (Full Width, Compact & Clean) */}
      {loadingInsights && !weather ? (
        <Card className="p-5 bg-white border border-gray-200 flex items-center justify-center h-28 shrink-0">
          <div className="flex items-center gap-2.5 text-gray-500 text-xs font-medium">
            <div className="w-4 h-4 border-2 border-gray-200 border-t-green-600 rounded-full animate-spin" />
            {t("weather.loading", "Loading weather intelligence...")}
          </div>
        </Card>
      ) : weather && today ? (
        <Card className="p-4 md:p-5 bg-white border border-gray-200 shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 md:pr-6 md:border-r border-gray-100 shrink-0">
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                <WeatherIcon size={24} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  {t("dash.todayWeather", "Today's Weather")}
                </div>
                <div className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                  {today.temperature_max_c != null ? `${Math.round(today.temperature_max_c)}°` : "–"}
                  <span className="text-base md:text-lg text-gray-400 font-semibold">
                    {" / "}
                    {today.temperature_min_c != null ? `${Math.round(today.temperature_min_c)}°` : "–"}
                  </span>
                </div>
                <div className="text-xs text-gray-500 font-medium mt-0.5">
                  {t("dash.wind", "Wind")}:{" "}
                  {today.wind_speed_max_kmh != null ? `${Math.round(today.wind_speed_max_kmh)} km/h` : "–"}{" "}
                  · {t("dash.rainProb", "Rain")}: {Math.round(today.precipitation_probability_max_pct ?? 0)}%
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-base md:text-lg font-bold text-gray-900 truncate">{weatherTitle}</h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1 line-clamp-2">
                {weatherMessage}
              </p>
            </div>

            <Link href="/app/weather" className="shrink-0">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl border-gray-200 text-gray-800 hover:border-green-600 hover:bg-green-50 hover:text-green-800 font-bold"
              >
                {t("dash.viewForecast", "7-Day Forecast")} <ArrowRight size={14} className="ml-1.5" />
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card className="p-4 md:p-5 bg-white border border-gray-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center">
              <CloudSun size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                {t("dash.weatherUnavailable", "Weather Unavailable")}
              </h3>
              <p className="text-xs text-gray-500">
                {t("dash.weatherUnavailableDesc", "Could not connect to weather service.")}
              </p>
            </div>
          </div>
          <Link href="/app/weather">
            <Button variant="outline" size="sm" className="rounded-xl">
              {t("dash.openWeather", "Open Weather")}
            </Button>
          </Link>
        </Card>
      )}

      {/* 3. Main Two-Column Grid (Balanced height with actionable farmer insights) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 lg:flex-1 lg:max-h-[360px] min-h-0">
        {/* Left Column: Nested 2-Column Sub-Grid (Fertilizer & Irrigation) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 h-full">
          <Link href="/app/fertilizer" className="group block h-full">
            <Card className="h-full p-4 md:p-5 bg-white border border-gray-200 hover:border-green-400 hover:shadow-md transition-all flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <FlaskConical size={18} />
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold truncate max-w-[140px] ${
                      fertilizer?.badge === "Due Now"
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {fertilizer?.badge || "NPK"}
                  </span>
                </div>
                <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  {t("dash.fertTitle", "Fertilizer Optimizer")}
                </h3>
                <p className="text-base md:text-lg font-bold text-gray-900 mt-1 line-clamp-1 group-hover:text-green-700 transition-colors">
                  {fertilizer?.title || t("dash.fertEmpty", "View NPK plan")}
                </p>
                {fertilizer?.fieldTotal && (
                  <p className="text-xs font-semibold text-green-700 mt-0.5 truncate">
                    {fertilizer.fieldTotal}
                  </p>
                )}
                <div className="mt-2.5 rounded-xl bg-gray-50 border border-gray-100 px-3 py-2 text-xs">
                  <p className="font-semibold text-gray-800 truncate">
                    {fertilizer?.stageWindow ||
                      translateStageLabel(activeCrop?.stage_name || "Vegetative", language)}
                  </p>
                  {fertilizer?.tip && (
                    <p
                      className={`mt-0.5 line-clamp-2 leading-snug ${
                        fertilizer.hasRainAlert ? "text-amber-700 font-medium" : "text-gray-600"
                      }`}
                    >
                      {fertilizer.tip}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-green-700">
                <span>{t("dash.fertOpen", "Open")}</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Card>
          </Link>

          <Link href="/app/irrigation" className="group block h-full">
            <Card className="h-full p-4 md:p-5 bg-white border border-gray-200 hover:border-green-400 hover:shadow-md transition-all flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <Droplets size={18} />
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize truncate max-w-[120px] ${
                      irrigation?.stagePriority?.toLowerCase() === "high"
                        ? "bg-amber-50 text-amber-800 border border-amber-200"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {irrigation?.stagePriority || "Water"}
                  </span>
                </div>
                <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  {t("dash.irrTitle", "Irrigation Planner")}
                </h3>
                <p className="text-base md:text-lg font-bold text-gray-900 mt-1 line-clamp-1 group-hover:text-green-700 transition-colors">
                  {irrigation?.decisionLabel || t("dash.irrEmpty", "Check schedule")}
                </p>
                {irrigation?.timingLine && (
                  <p className="text-xs font-semibold text-green-700 mt-0.5 truncate">
                    {irrigation.timingLine}
                    {irrigation.rainAdjusted ? ` · ${t("dash.rainAdj", "Rain adjusted")}` : ""}
                  </p>
                )}
                <div className="mt-2.5 rounded-xl bg-gray-50 border border-gray-100 px-3 py-2 text-xs text-gray-600">
                  <p className="line-clamp-3 leading-snug">
                    {irrigation?.reasonLine ||
                      translateStageLabel(activeCrop?.stage_name || "Vegetative", language)}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-green-700">
                <span>{t("dash.irrOpen", "Open")}</span>
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Card>
          </Link>
        </div>

        {/* Right Column: Vertically Stacked Horizontal Cards (Mandi Prices & Gov Schemes) */}
        <div className="flex flex-col gap-3.5 h-full">
          <Link href="/app/mandi" className="group block flex-1">
            <Card className="h-full p-4 md:p-5 bg-white border border-gray-200 hover:border-green-400 hover:shadow-md transition-all flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <IndianRupee size={18} />
                  </span>
                  <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider truncate">
                    {t("dash.mandiTitle", "Mandi Prices")}
                  </h3>
                  <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-100 text-gray-600 shrink-0">
                    {mandi?.isLive
                      ? t("mandi.liveToday", "Live Today")
                      : t("mandi.updatedToday", "Updated Today")}
                  </span>
                </div>

                {mandi && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        mandi.action === "sell_now"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : mandi.action === "hold"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-gray-100 text-gray-700 border-gray-200"
                      }`}
                    >
                      {t(`dash.action.${mandi.action}`, mandi.action.replace("_", " "))}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border ${
                        mandi.direction === "up"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : mandi.direction === "down"
                          ? "bg-red-50 text-red-600 border-red-200"
                          : "bg-gray-100 text-gray-700 border-gray-200"
                      }`}
                    >
                      {mandi.direction === "up" ? (
                        <TrendingUp size={12} />
                      ) : mandi.direction === "down" ? (
                        <TrendingDown size={12} />
                      ) : (
                        <Minus size={12} />
                      )}
                      {mandi.changePct > 0 ? "+" : ""}
                      {mandi.changePct}%
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-end justify-between gap-3 pt-1">
                {mandi ? (
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl md:text-2xl font-extrabold text-gray-900 leading-none">
                        ₹{Math.round(mandi.modalPrice).toLocaleString("en-IN")}
                        <span className="text-xs font-medium text-gray-500 ml-0.5">/qtl</span>
                      </span>
                      <span className="text-xs font-semibold text-green-700 truncate">
                        {t("dash.bestMarket", "Best")}: ₹
                        {Math.round(mandi.bestMarketPrice).toLocaleString("en-IN")} ({mandi.bestMarket})
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate mt-1">
                      ₹{Math.round(mandi.minPrice).toLocaleString("en-IN")}–₹
                      {Math.round(mandi.maxPrice).toLocaleString("en-IN")}
                      {mandi.msp
                        ? ` · ${t("dash.msp", "MSP")} ₹${Math.round(mandi.msp).toLocaleString("en-IN")}`
                        : mandi.reason
                        ? ` · ${mandi.reason}`
                        : ""}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {t("dash.mandiEmpty", "View mandi rates")}
                  </p>
                )}

                <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 shrink-0">
                  {t("dash.mandiOpen", "Prices")}{" "}
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Card>
          </Link>

          <Link href="/app/schemes" className="group block flex-1">
            <Card className="h-full p-4 md:p-5 bg-white border border-gray-200 hover:border-green-400 hover:shadow-md transition-all flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
                    <Landmark size={18} />
                  </span>
                  <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider truncate">
                    {t("dash.schemesTitle", "Gov Schemes")}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {schemes?.deadlineLabel && (
                    <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 truncate max-w-[120px]">
                      {schemes.deadlineLabel}
                    </span>
                  )}
                  {schemes && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 text-green-700 border border-green-200">
                      <CheckCircle2 size={11} />
                      {schemes.eligibleCount} {t("dash.schemesEligible", "Eligible")}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-end justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <p className="text-sm md:text-base font-bold text-gray-900 truncate group-hover:text-green-700 transition-colors">
                    {schemes
                      ? `${schemes.highlightName} · ${schemes.highlightBenefit}`
                      : t("dash.schemesEmpty", "Check farmer schemes")}
                  </p>
                  {schemes?.nextStep && (
                    <p className="text-xs text-gray-500 truncate mt-1">
                      {schemes.nextStep}
                    </p>
                  )}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 shrink-0">
                  {t("dash.schemesOpen", "Explore")}{" "}
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
