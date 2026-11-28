"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import {
  Sprout,
  Droplets,
  CalendarDays,
  AlertTriangle,
  Info,
  CheckCircle2,
  Clock3,
  CloudRain,
  RefreshCw,
  Ban,
  History,
} from "lucide-react";
import api from "@/lib/api";
import { useLanguage } from "@/lib/LanguageContext";
import { useActiveCrop } from "@/lib/ActiveCropContext";
import {
  translateBackendText,
  translateCropStage,
  translateCropName,
  translateSoilType,
  translateIrrigation,
  type IrrigationLanguage,
  type IrrigationTranslationKey,
} from "@/lib/irrigationTranslations";


type Farm = {
  id: number;
  crop?: string;
  stage?: string;
  soil_type?: string;
  sowing_date?: string | null;
  latitude?: number | null;
  longitude?: number | null;
};

type Recommendation = {
  decision: string;
  decision_label: string;
  urgency?: string;
  stage: string | null;
  stage_priority: string;
  stage_message: string;
  recommended_date: string | null;
  next_check_date?: string | null;
  days_until_due?: number | null;
  needs_first_irrigation?: boolean;
  show_irrigated_button?: boolean;
  rain_adjustment_days: number;
  rain_expected_soon: boolean;
  soil_feedback?: string | null;
  reason: string;
  advisories?: string[];
  warnings?: string[];
  weather_note?: string | null;
};

type IrrigationData = {
  farm_id: number;
  crop: string;
  soil_type: string;
  sowing_date: string | null;
  last_irrigation_date: string | null;
  recommendation: Recommendation;
  weather_available?: boolean;
  weather_adjustment: {
    rain_expected_soon: boolean;
    rain_adjustment_days: number;
  };
  disclaimer: string;
};

type IrrigationRecord = {
  date: string;
};

export default function IrrigationPage() {
  const { language } = useLanguage();
  const { activeCrop, loadingCrops } = useActiveCrop();
  const currentLanguage = language as IrrigationLanguage;

  const it = (key: IrrigationTranslationKey) =>
    translateIrrigation(key, currentLanguage);

  const bt = (text: string | null | undefined) =>
    translateBackendText(text, currentLanguage);

  const stageText = (stage: string | null | undefined) =>
    translateCropStage(stage, currentLanguage);

  const [farm, setFarm] = useState<Farm | null>(null);
  const [data, setData] = useState<IrrigationData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [noFarm, setNoFarm] = useState(false);

  const [soilFeedback, setSoilFeedback] = useState<string | null>(null);
  const [logging, setLogging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [irrigationHistory, setIrrigationHistory] = useState<
    IrrigationRecord[]
  >([]);

  const fetchRecommendation = async (
    farmData: Farm,
    feedback: string | null = null
  ): Promise<boolean> => {
    try {
      const response = await api.get(`/irrigation/${farmData.id}`, {
        params: feedback ? { soil_feedback: feedback } : undefined,
      });

      setData(response.data);
      setError(null);
      setActionError(null);
      return true;
    } catch (err: any) {
      console.error(
        "Irrigation recommendation error:",
        err.response?.status,
        err.response?.data,
        err
      );

      const detail =
        err.response?.data?.detail ||
        "Unable to load irrigation recommendation.";

      setActionError(detail);
      setError(detail);
      return false;
    }
  };

  useEffect(() => {
    if (loadingCrops) return;
    const fetchFarm = async () => {
      try {
        setLoading(true);
        setError(null);
        setNoFarm(false);

        const farmRes = await api.get("/farms/");
        const farms: Farm[] = farmRes.data;

        if (!farms || farms.length === 0) {
          setNoFarm(true);
          return;
        }

        const selectedFarm =
          (activeCrop?.farm_id
            ? farms.find((f) => f.id === activeCrop.farm_id)
            : undefined) || farms[0];
        setFarm(selectedFarm);
        await fetchRecommendation(selectedFarm);
      } catch (err: any) {
        console.error("Irrigation loading error:", err);
        setError(
          err.response?.data?.detail ||
            "Unable to load farm information."
        );
      } finally {
        setLoading(false);
      }
    };

    void fetchFarm();
  }, [activeCrop?.id, activeCrop?.farm_id, loadingCrops]);

  // Load locally stored irrigation history for the selected farm.
  // If no local history exists, seed it with the latest date
  // already available in the database.
  useEffect(() => {
    if (!farm || !data) return;

    const key = `irrigation_history_${farm.id}`;

    try {
      const stored = localStorage.getItem(key);

      if (stored) {
        const parsed: IrrigationRecord[] = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          setIrrigationHistory(parsed);
          return;
        }
      }

      const initialHistory: IrrigationRecord[] =
        data.last_irrigation_date
          ? [{ date: data.last_irrigation_date }]
          : [];

      setIrrigationHistory(initialHistory);

      if (initialHistory.length > 0) {
        localStorage.setItem(
          key,
          JSON.stringify(initialHistory)
        );
      }
    } catch (err) {
      console.error("Unable to load irrigation history:", err);
      setIrrigationHistory([]);
    }
  }, [farm?.id, data?.last_irrigation_date]);

  const handleSoilFeedback = async (feedback: string) => {
    if (!farm) return;

    const previous = soilFeedback;
    setSoilFeedback(feedback);
    setRefreshing(true);

    const ok = await fetchRecommendation(farm, feedback);

    if (!ok) {
      setSoilFeedback(previous);
    }

    setRefreshing(false);
  };

  const handleIrrigatedToday = async () => {
    if (!farm || hasIrrigatedToday) return;
    if (!farm) return;

    try {
      setLogging(true);
      setActionError(null);

      await api.post(`/irrigation/${farm.id}/log`);

      const today = getLocalDateString();
      
      const updatedHistory = [
        { date: today },
        ...irrigationHistory.filter((record) => record.date !== today),
      ];

      setIrrigationHistory(updatedHistory);

      try {
        localStorage.setItem(
          `irrigation_history_${farm.id}`,
          JSON.stringify(updatedHistory)
        );
      } catch (storageError) {
        console.error(
          "Unable to save local irrigation history:",
          storageError
        );
        setActionError(
          "Irrigation was recorded, but local history could not be saved on this device."
        );
      }

      setSoilFeedback(null);
      await fetchRecommendation(farm, null);
    } catch (err: any) {
      console.error(
        "Failed to log irrigation:",
        err.response?.data,
        err
      );

      setActionError(
        err.response?.data?.detail ||
          "Failed to record irrigation."
      );
    } finally {
      setLogging(false);
    }
  };

  const getLocalDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const hasIrrigatedToday = Boolean(
    data?.last_irrigation_date?.slice(0, 10) === getLocalDateString() ||
    irrigationHistory.some(
      (record) => record.date?.slice(0, 10) === getLocalDateString()
    )
  );
  const formatDate = (
    dateString: string | null | undefined
  ) => {
    if (!dateString) return it("notAvailable");

    const [year, month, day] = dateString
      .slice(0, 10)
      .split("-")
      .map(Number);

    const monthNames: Record<IrrigationLanguage, string[]> = {
      en: [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December",
      ],
      hi: [
        "जनवरी", "फ़रवरी", "मार्च", "अप्रैल",
        "मई", "जून", "जुलाई", "अगस्त",
        "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
      ],
      pa: [
        "ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ",
        "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ",
        "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ",
      ],
    };

    return `${day} ${monthNames[currentLanguage][month - 1]} ${year}`;
  };

  const getDecisionStyles = (decision: string) => {
    switch (decision) {
      case "IRRIGATE_TODAY":
        return {
          card: "bg-green-50 border-green-200",
          icon: "text-green-600",
          badge: "bg-green-100 text-green-800",
        };

      case "WAIT":
        return {
          card: "bg-amber-50 border-amber-200",
          icon: "text-amber-600",
          badge: "bg-amber-100 text-amber-800",
        };

      case "INSUFFICIENT_DATA":
        return {
          card: "bg-red-50 border-red-100",
          icon: "text-red-500",
          badge: "bg-red-100 text-red-700",
        };

      default:
        return {
          card: "bg-gray-50 border-gray-200",
          icon: "text-gray-500",
          badge: "bg-gray-100 text-gray-700",
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center">
          <Droplets
            className="mx-auto mb-3 text-green-600"
            size={36}
          />
          <p className="text-sm text-gray-500">
            {it("preparing")}
          </p>
        </div>
      </div>
    );
  }

  if (noFarm) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <Card className="max-w-md p-6 text-center">
          <Sprout
            className="mx-auto mb-3 text-green-600"
            size={32}
          />
          <h2 className="font-semibold text-gray-900">
            {it("noFarm")}
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            {it("addFarm")}
          </p>
        </Card>
      </div>
    );
  }

  if (!data || !farm) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <Card className="max-w-lg p-6 text-center border-red-100">
          <AlertTriangle
            className="mx-auto mb-3 text-red-500"
            size={32}
          />
          <h2 className="font-semibold text-gray-900">
            {it("unableToLoad")}
          </h2>
          <p className="text-sm text-red-600 mt-3">
            {bt(error || "Unable to generate irrigation recommendation.")}
          </p>
          <p className="text-sm text-gray-500 mt-3">
            {it("farmDescription")}
          </p>
        </Card>
      </div>
    );
  }

  const rec = data.recommendation;
  const styles = getDecisionStyles(rec.decision);

  const isDueToday = rec.decision === "IRRIGATE_TODAY";
  const isCritical = rec.stage_priority === "high";
  const isNotNeeded = rec.decision === "NOT_NEEDED";

  const showIrrigatedButton =
    rec.show_irrigated_button ??
    rec.decision === "IRRIGATE_TODAY";

  const nextIrrigationText = isDueToday
    ? it("today")
    : isNotNeeded
    ? it("noIrrigationNeeded")
    : rec.recommended_date
    ? formatDate(rec.recommended_date)
    : rec.next_check_date
    ? `${it("checkAgainOn")} ${formatDate(rec.next_check_date)}`
    : it("notAvailable");

  return (
    <div className="min-h-full bg-gradient-to-b from-green-50/60 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 py-6 md:px-8 md:py-8">
        {/* Page heading */}
        <div className="mb-7">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-2 rounded-xl bg-green-100 text-green-700">
                  <Droplets size={21} />
                </div>
                <span className="text-sm font-medium text-green-700">
                  {it("smartIrrigation")}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
                {it("pageTitle")}
              </h1>

              <p className="text-sm md:text-base text-gray-500 mt-1.5">
                {it("pageDescription")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 font-medium">
                <Sprout size={15} />
                {translateCropName(farm.crop, currentLanguage) || it("cropNotSpecified")}
              </span>

              {farm.soil_type && (
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-gray-200 text-gray-600">
                  <Droplets size={14} />
                  {translateSoilType(farm.soil_type, currentLanguage)}
                </span>
              )}
            </div>
          </div>
        </div>

        {actionError && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex gap-2">
            <AlertTriangle
              size={18}
              className="flex-shrink-0 mt-0.5"
            />
            <span>{bt(actionError)}</span>
          </div>
        )}

        {/* Main irrigation decision */}
        <Card
          className={`mb-6 overflow-hidden border-2 ${styles.card} ${
            refreshing ? "opacity-70" : ""
          }`}
        >
          <div className="h-1 bg-green-600" />

          <div className="p-5 md:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <CalendarDays
                    className="text-green-600"
                    size={16}
                  />
                  <span>{it("todayDecision")}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className={`flex-shrink-0 p-4 rounded-2xl bg-white ${styles.icon}`}
                  >
                    {isDueToday ? (
                      <CheckCircle2 size={42} />
                    ) : isNotNeeded ? (
                      <Ban size={42} />
                    ) : rec.decision === "INSUFFICIENT_DATA" ? (
                      <AlertTriangle size={42} />
                    ) : (
                      <Clock3 size={42} />
                    )}
                  </div>

                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
                      {rec.decision === "IRRIGATE_TODAY"
                        ? it("decisionIrrigateToday")
                        : rec.decision === "WAIT"
                        ? it("decisionWait")
                        : rec.decision === "NOT_NEEDED"
                        ? it("noIrrigationNeeded")
                        : it("decisionMoreInfo")}
                    </div>

                    <span
                      className={`inline-flex mt-2 text-xs font-bold px-2.5 py-1 rounded-full ${styles.badge}`}
                    >
                      {isCritical
                        ? it("criticalStage")
                        : it("normalStage")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="max-w-md">
                <p className="text-sm font-semibold text-gray-500 mb-1">
                  {it("whyRecommendation")}
                </p>
                <p className="text-base md:text-lg font-semibold leading-7 text-gray-900">
                  {bt(rec.reason)}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* First irrigation information */}
        {rec.needs_first_irrigation &&
          rec.decision !== "INSUFFICIENT_DATA" && (
            <div className="mb-6 rounded-2xl border-2 border-sky-200 bg-sky-50 px-5 py-4">
              <div className="flex gap-3">
                <Info
                  className="text-sky-600 flex-shrink-0 mt-0.5"
                  size={22}
                />
                <div>
                  <p className="font-semibold text-sky-900">
                    {it("firstIrrigation")}
                  </p>
                  <p className="text-sm md:text-base text-sky-800 mt-1">
                    {it("firstIrrigationBody")}
                  </p>
                </div>
              </div>
            </div>
          )}

        {/* Important crop stage */}
        {isCritical && !isNotNeeded && (
          <div className="mb-6 rounded-2xl border border-green-200 bg-green-50 px-5 py-4">
            <div className="flex gap-3">
              <Sprout
                className="text-green-600 flex-shrink-0 mt-0.5"
                size={22}
              />
              <div>
                <p className="font-semibold text-green-900">
                  {it("cropStagePrefix")} {stageText(rec.stage || farm.stage)}
                </p>
                <p className="text-sm md:text-base text-green-800 mt-1">
                  {bt(rec.stage_message)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stage-specific advice */}
        {rec.advisories && rec.advisories.length > 0 && (
          <Card className="mb-6 p-5 border-gray-200">
            <h2 className="font-bold text-gray-900 mb-2">
              {it("stageAdvice")}
            </h2>
            <ul className="space-y-1.5 text-sm md:text-base text-gray-700 list-disc pl-5">
              {rec.advisories.map((advice, i) => (
                <li key={i}>{bt(advice)}</li>
              ))}
            </ul>
          </Card>
        )}

        {/* Warnings */}
        {rec.warnings && rec.warnings.length > 0 && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
            <div className="flex gap-3">
              <AlertTriangle
                className="text-amber-600 flex-shrink-0 mt-0.5"
                size={20}
              />
              <ul className="space-y-1 text-sm text-amber-900">
                {rec.warnings.map((warning, i) => (
                  <li key={i}>{bt(warning)}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Next irrigation and weather */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Card className="p-5 border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-green-100 text-green-700">
                <CalendarDays size={21} />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">
                  {it("nextIrrigation")}
                </h2>
                <p className="text-sm text-gray-500">
                  {it("basedOnConditions")}
                </p>
              </div>
            </div>

            <div className="text-2xl font-bold text-gray-900">
              {nextIrrigationText}
            </div>

            {data.last_irrigation_date && (
              <p className="text-sm text-gray-500 mt-2">
                {it("recordedLastIrrigation")}{" "}
                <strong>
                  {formatDate(data.last_irrigation_date)}
                </strong>
              </p>
            )}
          </Card>

          <Card className="p-5 border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-sky-100 text-sky-700">
                <CloudRain size={21} />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">
                  {it("weatherImpact")}
                </h2>
                <p className="text-sm text-gray-500">
                  {it("weatherDescription")}
                </p>
              </div>
            </div>

            {data.weather_available === false ? (
              <p className="text-sm font-semibold text-gray-900">
                {it("weatherUnavailableShort")}
              </p>
            ) : rec.rain_expected_soon ? (
              <p className="text-sm font-semibold text-gray-900">
                {it("rainExpectedShort")}
              </p>
            ) : rec.rain_adjustment_days > 0 ? (
              <p className="text-sm font-semibold text-gray-900">
                {it("rainfallAdjusted")}{" "}
                {rec.rain_adjustment_days} {it("days")}.
              </p>
            ) : (
              <p className="text-sm font-semibold text-gray-900">
                {it("noRainAdjustmentShort")}
              </p>
            )}

            {rec.weather_note && (
              <p className="text-sm text-gray-600 mt-2">
                {bt(rec.weather_note)}
              </p>
            )}
          </Card>
        </div>

        {/* Soil feedback */}
        <section className="mb-6">
          <Card className="p-5 md:p-6">
            <div className="flex gap-3 mb-5">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-700">
                <Droplets size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {it("soilQuestion")}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {it("soilDescription")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  value: "too dry",
                  label: it("tooDry"),
                  description: it("tooDryDescription"),
                },
                {
                  value: "normal",
                  label: it("normal"),
                  description: it("normalDescription"),
                },
                {
                  value: "too wet",
                  label: it("tooWet"),
                  description: it("tooWetDescription"),
                },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSoilFeedback(option.value)}
                  disabled={refreshing}
                  className={`min-h-[76px] rounded-xl border-2 px-3 py-3 text-left transition disabled:opacity-60 ${
                    soilFeedback === option.value
                      ? "border-green-500 bg-green-50 text-green-800"
                      : "border-gray-200 bg-white text-gray-700 hover:border-green-300 hover:bg-green-50/50"
                  }`}
                >
                  <span className="block font-semibold text-center">
                    {option.label}
                  </span>
                  <span className="block text-xs text-gray-500 text-center mt-1">
                    {option.description}
                  </span>
                </button>
              ))}
            </div>

            {refreshing && (
              <p className="text-xs text-green-700 mt-3">
                {it("updatingRecommendation")}
              </p>
            )}
          </Card>
        </section>

        {/* Record irrigation */}
        {showIrrigatedButton && (
          <section className="mb-6">
            <Card className="p-5 md:p-6 border-green-100 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {rec.needs_first_irrigation
                      ? it("firstIrrigationQuestion")
                      : it("irrigatedTodayQuestion")}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {it("recordIrrigation")}
                  </p>
                </div>

                <button
                  onClick={handleIrrigatedToday}
                  disabled={logging || hasIrrigatedToday}
                  aria-disabled={logging || hasIrrigatedToday}
                  className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl text-white font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed ${
                    hasIrrigatedToday
                      ? "bg-gray-400 hover:bg-gray-400"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                  >
                  {logging ? (
                    <>
                      <RefreshCw
                        size={18}
                        className="animate-spin"
                      />
                      {it("saving")}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      {hasIrrigatedToday
                       ? it("alreadyIrrigatedToday")
                       : it("irrigatedToday")}
                    </>
                  )}
                </button>
              </div>
            </Card>
          </section>
        )}

        {/* Irrigation history */}
        <section className="mb-6">
          <Card className="p-5 md:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
                <History size={21} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {it("irrigationHistory")}
                </h2>
                <p className="text-sm text-gray-500">
                  {it("localHistoryDescription")}
                </p>
              </div>
            </div>

            {irrigationHistory.length > 0 ? (
              <div className="space-y-3">
                {irrigationHistory.map((record, index) => (
                  <div
                    key={`${record.date}-${index}`}
                    className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-50 text-green-600">
                        <Droplets size={17} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {it("recordedHistory")}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(record.date)}
                        </p>
                      </div>
                    </div>

                    {index === 0 && (
                      <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                        {it("historyLatest")}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                {it("historyEmpty")}
              </p>
            )}
          </Card>
        </section>

        {/* Farm information */}
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {it("farmInformation")}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <FarmInfo
              label={it("farmCrop")}
              value={translateCropName(farm.crop, currentLanguage) || "–"}
            />

            <FarmInfo
              label={it("farmStage")}
              value={stageText(farm.stage) || "–"}
            />

            <FarmInfo
              label={it("soilTypeLabel")}
              value={translateSoilType(farm.soil_type, currentLanguage) || "–"}
            />
          </div>
        </section>

        {/* Disclaimer */}
        <Card className="p-4 bg-gray-50/80 border-gray-200">
          <div className="flex gap-3">
            <Info
              size={18}
              className="text-gray-500 flex-shrink-0 mt-0.5"
            />
            <p className="text-sm text-gray-500 leading-relaxed">
              {bt(data.disclaimer)}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FarmInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Card className="p-4">
      <div className="text-xs text-gray-500">{label}</div>
      <div className="font-semibold text-gray-900 mt-1 capitalize">
        {value}
      </div>
    </Card>
  );
}