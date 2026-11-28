"use client";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import api from "@/lib/api";
import {
  translateCropLabel,
  useLanguage,
} from "@/lib/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  User,
  Calendar,
  CheckCircle2,
  Edit2,
  Loader2,
  MapPinned,
  Sprout,
} from "lucide-react";

const stepVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

const PRIMARY_CROPS = [
  { id: "Apple", image: "/crops/apple.jpg" },
  { id: "Maize", image: "/crops/corn.jpg" },
  { id: "Potato", image: "/crops/potato.jpg" },
  { id: "Rice", image: "/crops/rice.jpg" },
  { id: "Sugarcane", image: "/crops/sugarcane.jpg" },
  { id: "Tea", image: "/crops/tea.jpg" },
  { id: "Wheat", image: "/crops/wheat.jpg" },
] as const;

const MONTHS = [
  { value: 1, en: "January", hi: "जनवरी", pa: "ਜਨਵਰੀ" },
  { value: 2, en: "February", hi: "फरवरी", pa: "ਫਰਵਰੀ" },
  { value: 3, en: "March", hi: "मार्च", pa: "ਮਾਰਚ" },
  { value: 4, en: "April", hi: "अप्रैल", pa: "ਅਪ੍ਰੈਲ" },
  { value: 5, en: "May", hi: "मई", pa: "ਮਈ" },
  { value: 6, en: "June", hi: "जून", pa: "ਜੂਨ" },
  { value: 7, en: "July", hi: "जुलाई", pa: "ਜੁਲਾਈ" },
  { value: 8, en: "August", hi: "अगस्त", pa: "ਅਗਸਤ" },
  { value: 9, en: "September", hi: "सितंबर", pa: "ਸਤੰਬਰ" },
  { value: 10, en: "October", hi: "अक्टूबर", pa: "ਅਕਤੂਬਰ" },
  { value: 11, en: "November", hi: "नवंबर", pa: "ਨਵੰਬਰ" },
  { value: 12, en: "December", hi: "दिसंबर", pa: "ਦਸੰਬਰ" },
];

const MOCK_LOCATIONS: Record<string, Record<string, string[]>> = {
  Punjab: {
    Patiala: ["Rajpura", "Nabha", "Samana"],
    Ludhiana: ["Khanna", "Jagraon", "Raikot"],
    Amritsar: ["Ajnala", "Attari", "Beas"],
  },
  Haryana: {
    Karnal: ["Nilokheri", "Indri", "Gharaunda"],
    Ambala: ["Naraingarh", "Barara", "Saha"],
  },
  Maharashtra: {
    Pune: ["Haveli", "Khed", "Mulshi"],
    Nashik: ["Malegaon", "Sinnar", "Igatpuri"],
  },
};

const FALLBACK_COORDS: Record<string, { latitude: number; longitude: number }> = {
  Patiala: { latitude: 30.3398, longitude: 76.3869 },
  Ludhiana: { latitude: 30.901, longitude: 75.8573 },
  Amritsar: { latitude: 31.634, longitude: 74.8723 },
  Karnal: { latitude: 29.6857, longitude: 76.9905 },
  Ambala: { latitude: 30.3782, longitude: 76.7767 },
  Pune: { latitude: 18.5204, longitude: 73.8567 },
  Nashik: { latitude: 19.9975, longitude: 73.7898 },
};

interface SoilInfo {
  soil_type: string;
  sand_pct?: number | null;
  silt_pct?: number | null;
  clay_pct?: number | null;
  ph?: number | null;
  source?: string;
}

export default function Onboarding() {
  const TOTAL_STEPS = 5;
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { t, language, setCustomBackAction } = useLanguage();

  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;
  const todayStr = `${currentYear}-${String(currentMonth).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const [data, setData] = useState({
    name: "",
    crop_name: "",
    state: "",
    district: "",
    village: "",
    land_size: 5,
    land_unit: "Acres",
    latitude: null as number | null,
    longitude: null as number | null,
  });

  // Sowing date state matching AddCropModal ("+ Add Crop")
  const [dateMode, setDateMode] = useState<"exact" | "approx">("exact");
  const [sowingDate, setSowingDate] = useState(todayStr);
  const [sowingPeriod, setSowingPeriod] = useState<"early" | "mid" | "late">("mid");
  const [sowingMonth, setSowingMonth] = useState(currentMonth);
  const [sowingYear, setSowingYear] = useState(currentYear);

  const [locationMode, setLocationMode] = useState<"choice" | "manual" | "gps">("choice");
  const [gpsStatus, setGpsStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [soilInfo, setSoilInfo] = useState<SoilInfo | null>(null);
  const [isOtherUnit, setIsOtherUnit] = useState(false);

  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    setCustomBackAction(() => {
      if (stepRef.current > 1) {
        setStep((s) => s - 1);
      } else {
        setShowCancelModal(true);
      }
    });

    window.history.pushState(null, "", window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
      if (stepRef.current > 1) {
        setStep((s) => s - 1);
      } else {
        setShowCancelModal(true);
      }
    };
    window.addEventListener("popstate", handlePopState);

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [setCustomBackAction]);

  const confirmCancel = async () => {
    setIsCancelling(true);
    try {
      await api.delete("/users/me");
    } catch (e) {
      console.error("Failed to delete user on backend", e);
    } finally {
      localStorage.removeItem("token");
      setCustomBackAction(null);
      router.push("/welcome");
    }
  };

  // Silently resolve soil type via SoilGrids REST API in the background
  const detectSoilSilently = useCallback(async (lat: number, lon: number): Promise<SoilInfo | null> => {
    try {
      const res = await api.get<SoilInfo>("/crops/soil-from-location", {
        params: { lat, lon },
      });
      setSoilInfo(res.data);
      return res.data;
    } catch (err) {
      console.error("Background SoilGrids detection failed:", err);
      return null;
    }
  }, []);

  const geocodeManualLocation = async (
    stateName: string,
    districtName: string,
    villageName: string
  ): Promise<{ latitude: number; longitude: number } | null> => {
    const query = [villageName, districtName, stateName, "India"]
      .filter(Boolean)
      .join(", ");

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`
      );
      const results = await res.json();
      if (Array.isArray(results) && results.length > 0) {
        return {
          latitude: Number(results[0].lat),
          longitude: Number(results[0].lon),
        };
      }
    } catch {
      // Fall back to district coordinates below
    }

    return FALLBACK_COORDS[districtName] || null;
  };

  const handleNext = () => setStep((s) => s + 1);

  const handleLocationContinue = () => {
    if (locationMode === "manual") {
      void (async () => {
        const coords = await geocodeManualLocation(
          data.state,
          data.district,
          data.village
        );
        if (coords) {
          setData((prev) => ({
            ...prev,
            latitude: coords.latitude,
            longitude: coords.longitude,
          }));
          void detectSoilSilently(coords.latitude, coords.longitude);
        }
      })();
    } else if (data.latitude != null && data.longitude != null && !soilInfo) {
      void detectSoilSilently(data.latitude, data.longitude);
    }
    setStep((s) => s + 1);
  };

  const handleFinish = async () => {
    setIsSaving(true);
    try {
      let latitude = data.latitude;
      let longitude = data.longitude;

      if (locationMode === "manual" && (latitude == null || longitude == null)) {
        const coordinates = await geocodeManualLocation(
          data.state,
          data.district,
          data.village
        );
        if (!coordinates) {
          alert("Could not determine coordinates for the selected location. Please try again.");
          return;
        }
        latitude = coordinates.latitude;
        longitude = coordinates.longitude;
      }

      let resolvedSoilType = soilInfo?.soil_type;
      if (!resolvedSoilType && latitude != null && longitude != null) {
        const detected = await detectSoilSilently(latitude, longitude);
        resolvedSoilType = detected?.soil_type;
      }

      // 1. Save Farmer Profile
      await api.post("/users/profile", {
        name: data.name,
        state: data.state,
        district: data.district,
        village: data.village,
      });

      // 2. Save Primary Crop (server computes exact DAS & stage and creates Farm + FarmerCrop)
      await api.post("/crops", {
        crop_name: data.crop_name,
        sowing_date: dateMode === "exact" ? sowingDate : null,
        sowing_period: dateMode === "approx" ? sowingPeriod : null,
        sowing_month: dateMode === "approx" ? sowingMonth : null,
        sowing_year: dateMode === "approx" ? sowingYear : null,
        land_area: Number(data.land_size) || 1,
        land_unit: data.land_unit || "Acres",
        soil_type: resolvedSoilType || undefined,
        latitude,
        longitude,
      });

      if (typeof window !== "undefined") {
        localStorage.removeItem("kisanai_active_crop_id");
        localStorage.setItem("profile_complete", "true");
      }

      setCustomBackAction(null);
      setShowSuccess(true);
      setTimeout(() => {
        router.push("/app");
      }, 1800);
    } catch (e: unknown) {
      console.error("Save error:", e);
      const errObj = e as { response?: { data?: { detail?: unknown } } };
      const detail = errObj?.response?.data?.detail;
      alert(
        t("onboarding.error_saving") +
          (detail ? `: ${JSON.stringify(detail)}` : "")
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleGetLocation = () => {
    setLocationMode("gps");
    setGpsStatus("loading");
    setSoilInfo(null);
    if (!navigator.geolocation) {
      setGpsStatus("error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const geoData = await res.json();
          if (geoData && geoData.address) {
            const addr = geoData.address;
            const village =
              addr.village || addr.town || addr.city || addr.suburb || "";
            const district = addr.state_district || addr.county || "";
            const state = addr.state || "";
            setData((prev) => ({
              ...prev,
              latitude,
              longitude,
              state,
              district,
              village,
            }));
            setGpsStatus("success");
            void detectSoilSilently(latitude, longitude);
          } else {
            setGpsStatus("error");
          }
        } catch {
          setGpsStatus("error");
        }
      },
      () => {
        setGpsStatus("error");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <>
      <div className="min-h-screen bg-[#F7F9F8] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-green-100/50 to-transparent pointer-events-none" />

        <AnimatePresence mode="wait">
          {showSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center text-center border border-gray-100"
            >
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={48} className="text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">All Set!</h1>
              <p className="text-gray-500 text-lg">
                Your farm profile has been created successfully. Redirecting you to the dashboard...
              </p>
              <Loader2 className="w-6 h-6 text-green-500 animate-spin mt-8" />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`w-full relative z-10 transition-all duration-500 ease-in-out ${
                step === 2 ? "max-w-2xl" : step === 5 ? "max-w-3xl" : "max-w-lg"
              }`}
            >
              <div className="mb-8">
                <div className="flex justify-between text-xs font-semibold text-gray-400 mb-2 px-1">
                  <span>
                    Step {step} of {TOTAL_STEPS}
                  </span>
                  <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-green-500 rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
              </div>

              <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 md:p-8 border border-gray-100 min-h-[450px] max-h-[85vh] flex flex-col">
                <AnimatePresence mode="wait">
                  {/* STEP 1: Farmer Name */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full flex-1"
                    >
                      <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                        <User size={28} strokeWidth={2} />
                      </div>
                      <h1 className="text-2xl font-bold mb-3 text-gray-900">
                        {t("onboarding.title")}
                      </h1>
                      <p className="text-gray-500 mb-8">{t("onboarding.step1.q")}</p>

                      <div className="mt-auto">
                        <input
                          className="w-full text-lg px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl mb-6 focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all shadow-sm"
                          placeholder={t("onboarding.step1.placeholder")}
                          value={data.name}
                          onChange={(e) => setData({ ...data, name: e.target.value })}
                          autoFocus
                        />
                        <Button
                          size="lg"
                          className="w-full rounded-2xl shadow-md py-6 text-lg"
                          onClick={handleNext}
                          disabled={!data.name.trim()}
                        >
                          {t("onboarding.btn.continue")}
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Single Primary Crop Selection (7 supported crops) */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full flex-1"
                    >
                      <h1 className="text-2xl font-bold mb-6 text-gray-900">
                        {t("onboarding.step2.q", "Which primary crop are you growing?")}
                      </h1>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 overflow-y-auto p-2 scrollbar-thin">
                        {PRIMARY_CROPS.map((crop) => {
                          const isSelected = data.crop_name === crop.id;
                          return (
                            <Card
                              key={crop.id}
                              className={`relative flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-all border-2 rounded-2xl h-full min-h-[120px] ${
                                isSelected
                                  ? "border-green-500 bg-green-50 shadow-md ring-2 ring-green-500 ring-offset-1 z-10"
                                  : "border-gray-100 hover:border-green-200 hover:bg-gray-50"
                              }`}
                              onClick={() => setData({ ...data, crop_name: crop.id })}
                            >
                              {isSelected && (
                                <CheckCircle2
                                  size={18}
                                  className="absolute top-2 right-2 text-green-600 bg-white rounded-full z-20"
                                />
                              )}
                              <div className="w-14 h-14 sm:w-16 sm:h-16 relative mb-2 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                                <Image
                                  src={crop.image}
                                  alt={crop.id}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <span
                                className={`text-xs font-semibold leading-tight ${
                                  isSelected ? "text-green-800" : "text-gray-600"
                                }`}
                              >
                                {translateCropLabel(crop.id, language)}
                              </span>
                            </Card>
                          );
                        })}
                      </div>
                      <div className="mt-auto">
                        <Button
                          size="lg"
                          className="w-full rounded-2xl shadow-md py-6 text-lg"
                          onClick={handleNext}
                          disabled={!data.crop_name}
                        >
                          {t("onboarding.btn.continue")}
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Sowing Date (Exact Date or Early/Mid/Late Month) */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full flex-1"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h1 className="text-2xl font-bold text-gray-900">
                          {t("onboarding.step2b.sowing_q", "When was your primary crop sown?")}
                        </h1>
                        {data.crop_name && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-800 shrink-0">
                            <Sprout size={13} />
                            {translateCropLabel(data.crop_name, language)}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-6">
                        {t(
                          "onboarding.step2b.auto_stage",
                          "Crop stage is calculated automatically from your sowing date."
                        )}
                      </p>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500">
                            <Calendar size={14} /> {t("cropModal.sowingDate", "Sowing Date")}
                          </label>
                          <div className="inline-flex rounded-xl bg-gray-100 p-1 text-xs font-semibold">
                            <button
                              type="button"
                              onClick={() => setDateMode("exact")}
                              className={`px-3 py-1.5 rounded-lg transition-colors ${
                                dateMode === "exact"
                                  ? "bg-white text-gray-900 shadow-xs"
                                  : "text-gray-500 hover:text-gray-800"
                              }`}
                            >
                              {t("cropModal.exactDate", "Exact Date")}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDateMode("approx")}
                              className={`px-3 py-1.5 rounded-lg transition-colors ${
                                dateMode === "approx"
                                  ? "bg-white text-gray-900 shadow-xs"
                                  : "text-gray-500 hover:text-gray-800"
                              }`}
                            >
                              {t("cropModal.approx", "Early/Mid/Late")}
                            </button>
                          </div>
                        </div>

                        {dateMode === "exact" ? (
                          <input
                            type="date"
                            value={sowingDate}
                            max={todayStr}
                            onChange={(e) => setSowingDate(e.target.value)}
                            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base font-semibold text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-100"
                          />
                        ) : (
                          <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-2.5">
                              {(["early", "mid", "late"] as const).map((period) => {
                                const periodDay = period === "early" ? 5 : period === "late" ? 25 : 15;
                                const isFuturePeriod =
                                  sowingYear === currentYear &&
                                  sowingMonth === currentMonth &&
                                  periodDay > today.getDate();
                                return (
                                  <button
                                    key={period}
                                    type="button"
                                    disabled={isFuturePeriod}
                                    onClick={() => setSowingPeriod(period)}
                                    className={`rounded-xl border py-2.5 text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                                      sowingPeriod === period
                                        ? "border-green-600 bg-green-50 text-green-800"
                                        : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                                    }`}
                                  >
                                    {t(`cropModal.${period}`, period)}
                                  </button>
                                );
                              })}
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <select
                                value={sowingMonth}
                                onChange={(e) => {
                                  const nextMonth = Number(e.target.value);
                                  setSowingMonth(nextMonth);
                                  const periodDay =
                                    sowingPeriod === "early" ? 5 : sowingPeriod === "late" ? 25 : 15;
                                  if (
                                    sowingYear === currentYear &&
                                    nextMonth === currentMonth &&
                                    periodDay > today.getDate()
                                  ) {
                                    setSowingPeriod(today.getDate() >= 15 ? "mid" : "early");
                                  }
                                }}
                                className="rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm font-semibold text-gray-800 focus:border-green-600 focus:outline-none"
                              >
                                {MONTHS.filter(
                                  (m) => sowingYear < currentYear || m.value <= currentMonth
                                ).map((m) => (
                                  <option key={m.value} value={m.value}>
                                    {language === "hi"
                                      ? m.hi
                                      : language === "pa"
                                      ? m.pa
                                      : m.en}
                                  </option>
                                ))}
                              </select>
                              <select
                                value={sowingYear}
                                onChange={(e) => {
                                  const nextYear = Number(e.target.value);
                                  setSowingYear(nextYear);
                                  if (nextYear === currentYear && sowingMonth > currentMonth) {
                                    setSowingMonth(currentMonth);
                                  }
                                }}
                                className="rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-3 text-sm font-semibold text-gray-800 focus:border-green-600 focus:outline-none"
                              >
                                {[currentYear, currentYear - 1].map((yr) => (
                                  <option key={yr} value={yr}>
                                    {yr}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-auto pt-6">
                        <Button
                          size="lg"
                          className="w-full rounded-2xl shadow-md py-6 text-lg"
                          onClick={handleNext}
                        >
                          {t("onboarding.btn.continue")}
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: Farm Location (Soil Type detected silently via SoilGrids REST API) */}
                  {step === 4 && (
                    <motion.div
                      key="step4"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full flex-1"
                    >
                      <h1 className="text-2xl font-bold mb-6 text-gray-900 shrink-0">
                        {t("onboarding.step3.q")}
                      </h1>

                      <div className="flex-1 flex flex-col mb-2 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                        {locationMode === "choice" && (
                          <div className="flex flex-col gap-4 mt-2">
                            <button
                              type="button"
                              onClick={handleGetLocation}
                              className="w-full bg-white border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 rounded-2xl p-4 text-left transition-all flex items-center gap-4 shadow-sm group"
                            >
                              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0 group-hover:scale-110 transition-transform">
                                <MapPinned size={24} />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900 mb-0.5 leading-tight">
                                  {t("onboarding.step4.choice.gps", "Use My Current Location")}
                                </h3>
                                <p className="text-sm text-gray-500 leading-tight">
                                  {t("onboarding.step4.choice.gps_desc", "Automatically detect location")}
                                </p>
                              </div>
                            </button>

                            <div className="flex items-center justify-center gap-4 py-1 opacity-50">
                              <div className="flex-1 h-px bg-gray-300"></div>
                              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                OR
                              </span>
                              <div className="flex-1 h-px bg-gray-300"></div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setLocationMode("manual");
                                setSoilInfo(null);
                              }}
                              className="w-full bg-white border-2 border-gray-100 hover:border-gray-400 hover:bg-gray-50 rounded-2xl p-4 text-left transition-all flex items-center gap-4 shadow-sm group"
                            >
                              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 shrink-0 group-hover:scale-110 transition-transform group-hover:text-gray-800 group-hover:bg-gray-200">
                                <Edit2 size={24} />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900 mb-0.5 leading-tight">
                                  {t("onboarding.step4.choice.manual", "Enter Location Manually")}
                                </h3>
                                <p className="text-sm text-gray-500 leading-tight">
                                  {t("onboarding.step4.choice.manual_desc", "Select your state, district and village")}
                                </p>
                              </div>
                            </button>
                          </div>
                        )}

                        {locationMode === "gps" && (
                          <div className="flex flex-col items-center justify-center text-center py-6 h-full">
                            {gpsStatus === "loading" && (
                              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4">
                                  <Loader2 size={32} className="animate-spin" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">
                                  {t("onboarding.step4.gps.loading", "Finding your location...")}
                                </h3>
                              </div>
                            )}
                            {gpsStatus === "error" && (
                              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300 w-full">
                                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                                  <AlertCircle size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                  {t("onboarding.step4.gps.error", "Couldn't access your location.")}
                                </h3>
                                <p className="text-sm text-gray-500 mb-6 max-w-[250px] leading-relaxed">
                                  {t(
                                    "onboarding.step4.gps.error_desc",
                                    "Please allow location access or enter your location manually."
                                  )}
                                </p>
                                <div className="flex flex-col gap-3 w-full">
                                  <Button
                                    variant="outline"
                                    className="w-full py-4 rounded-xl text-base font-semibold"
                                    onClick={handleGetLocation}
                                  >
                                    {t("onboarding.step4.gps.try_again", "Try Again")}
                                  </Button>
                                  <Button
                                    className="w-full py-4 rounded-xl text-base font-semibold"
                                    onClick={() => setLocationMode("manual")}
                                  >
                                    {t("onboarding.step4.choice.manual", "Enter Location Manually")}
                                  </Button>
                                </div>
                              </div>
                            )}
                            {gpsStatus === "success" && (
                              <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300 w-full">
                                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                  <CheckCircle2 size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                  {t("onboarding.step4.gps.success", "Location Found")}
                                </h3>
                                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 w-full my-4">
                                  <p className="font-bold text-gray-800 text-lg mb-1">
                                    {data.village ? `${data.village}, ` : ""}
                                    {data.district}
                                  </p>
                                  <p className="text-sm text-gray-500 font-medium">{data.state}</p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setLocationMode("choice")}
                                  className="text-sm font-semibold text-green-600 hover:text-green-700 underline mt-1 p-2"
                                >
                                  {t("onboarding.step4.change", "Change Location Method")}
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                        {locationMode === "manual" && (
                          <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-right-4 duration-300">
                            <div>
                              <label className="text-sm font-semibold text-gray-600 block mb-1.5">
                                {t("onboarding.step3.state")}
                              </label>
                              <div className="relative">
                                <select
                                  className="w-full text-base px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all shadow-sm appearance-none font-medium text-gray-800"
                                  value={data.state}
                                  onChange={(e) => {
                                    setSoilInfo(null);
                                    setData({
                                      ...data,
                                      state: e.target.value,
                                      district: "",
                                      village: "",
                                      latitude: null,
                                      longitude: null,
                                    });
                                  }}
                                >
                                  <option value="">
                                    {t("onboarding.step4.select_state", "Select State")}
                                  </option>
                                  {Object.keys(MOCK_LOCATIONS).map((s) => (
                                    <option key={s} value={s}>
                                      {s}
                                    </option>
                                  ))}
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                  </svg>
                                </div>
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-semibold text-gray-600 block mb-1.5">
                                {t("onboarding.step3.district")}
                              </label>
                              <div className="relative">
                                <select
                                  className="w-full text-base px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all shadow-sm appearance-none disabled:opacity-50 disabled:bg-gray-100 font-medium text-gray-800"
                                  value={data.district}
                                  onChange={(e) => {
                                    setSoilInfo(null);
                                    setData({
                                      ...data,
                                      district: e.target.value,
                                      village: "",
                                      latitude: null,
                                      longitude: null,
                                    });
                                  }}
                                  disabled={!data.state}
                                >
                                  <option value="">
                                    {t("onboarding.step4.select_district", "Select District")}
                                  </option>
                                  {data.state &&
                                    MOCK_LOCATIONS[data.state] &&
                                    Object.keys(MOCK_LOCATIONS[data.state]).map((d) => (
                                      <option key={d} value={d}>
                                        {d}
                                      </option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                  </svg>
                                </div>
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-semibold text-gray-600 block mb-1.5">
                                {t("onboarding.step4.manual.village", "Village / Town")}
                              </label>
                              <div className="relative">
                                <select
                                  className="w-full text-base px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all shadow-sm appearance-none disabled:opacity-50 disabled:bg-gray-100 font-medium text-gray-800"
                                  value={data.village}
                                  onChange={(e) => {
                                    setSoilInfo(null);
                                    setData({
                                      ...data,
                                      village: e.target.value,
                                      latitude: null,
                                      longitude: null,
                                    });
                                  }}
                                  disabled={!data.district}
                                >
                                  <option value="">
                                    {t("onboarding.step4.select_village", "Select Village")}
                                  </option>
                                  {data.state &&
                                    data.district &&
                                    MOCK_LOCATIONS[data.state]?.[data.district]?.map((v) => (
                                      <option key={v} value={v}>
                                        {v}
                                      </option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                  </svg>
                                </div>
                              </div>
                            </div>
                            <div className="text-center mt-1">
                              <button
                                type="button"
                                onClick={() => setLocationMode("choice")}
                                className="text-sm font-semibold text-gray-500 hover:text-gray-700 underline p-2"
                              >
                                {t("onboarding.step4.change", "Change Location Method")}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-auto pt-4 border-t border-gray-100 shrink-0">
                        <Button
                          size="lg"
                          className="w-full rounded-2xl shadow-md py-6 text-lg"
                          onClick={handleLocationContinue}
                          disabled={
                            locationMode === "choice" ||
                            (locationMode === "gps" && gpsStatus !== "success") ||
                            !data.state ||
                            !data.district
                          }
                        >
                          {t("onboarding.btn.continue")}
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5 (Final Step): Land Size */}
                  {step === 5 && (
                    <motion.div
                      key="step5"
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.3 }}
                      className="flex flex-col h-full flex-1 min-h-0"
                    >
                      <div className="flex-1 flex flex-col mb-2 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-200">
                        <h1 className="text-2xl font-bold text-gray-900 mb-6 shrink-0">
                          {t("onboarding.step4.q", "How much land do you farm?")}
                        </h1>

                        <div className="flex flex-col md:flex-row gap-8 shrink-0 flex-1">
                          {/* Left: Unit Selection */}
                          <div className="flex-1 shrink-0">
                            <label className="text-sm font-semibold text-gray-600 block mb-3">
                              {t("onboarding.step4.q_unit", "Select measurement unit:")}
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {["Acres", "Bigha", "Kanal", "Hectare"].map((unit) => (
                                <button
                                  type="button"
                                  key={unit}
                                  onClick={() => {
                                    setData({
                                      ...data,
                                      land_unit: unit,
                                      land_size:
                                        data.land_size ||
                                        (unit === "Acres" || unit === "Hectare" ? 5 : 10),
                                    });
                                    setIsOtherUnit(false);
                                  }}
                                  className={`px-4 py-2.5 rounded-xl border-2 font-bold text-sm transition-all ${
                                    data.land_unit === unit && !isOtherUnit
                                      ? "border-green-500 bg-green-50 text-green-700"
                                      : "border-gray-200 bg-white text-gray-600 hover:border-green-200"
                                  }`}
                                >
                                  {t(`onboarding.unit.${unit.toLowerCase()}`, unit)}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() => {
                                  setIsOtherUnit(true);
                                  if (["Acres", "Bigha", "Kanal", "Hectare"].includes(data.land_unit)) {
                                    setData({ ...data, land_unit: "" });
                                  }
                                }}
                                className={`px-4 py-2.5 rounded-xl border-2 font-bold text-sm transition-all ${
                                  isOtherUnit
                                    ? "border-green-500 bg-green-50 text-green-700"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-green-200"
                                }`}
                              >
                                {t("onboarding.unit.other", "Other")}
                              </button>
                            </div>

                            {isOtherUnit && (
                              <div className="mt-3 animate-in fade-in zoom-in duration-200">
                                <input
                                  type="text"
                                  className="w-full text-base px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all shadow-sm"
                                  placeholder={t(
                                    "onboarding.unit.other_placeholder",
                                    "Enter unit (e.g. Marla)"
                                  )}
                                  value={data.land_unit}
                                  onChange={(e) =>
                                    setData({ ...data, land_unit: e.target.value })
                                  }
                                />
                              </div>
                            )}
                          </div>

                          {/* Right: Quantity Controls */}
                          <div className="w-full md:w-72 flex flex-col items-center justify-center bg-gray-50 rounded-3xl p-5 border border-gray-100 shadow-sm shrink-0 mb-4 md:mb-0">
                            <div className="flex items-center justify-center gap-3 w-full">
                              <button
                                type="button"
                                onClick={() => {
                                  const increment =
                                    data.land_unit === "Acres" || data.land_unit === "Hectare"
                                      ? 0.5
                                      : 1;
                                  setData({
                                    ...data,
                                    land_size: Math.max(
                                      increment,
                                      Number(data.land_size) - increment
                                    ),
                                  });
                                }}
                                className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-green-500 hover:text-green-600 hover:bg-green-50 shadow-sm transition-all shrink-0 active:scale-95"
                              >
                                <span className="text-2xl font-medium">−</span>
                              </button>

                              <div className="flex-1 relative flex flex-col items-center">
                                <input
                                  type="number"
                                  className="w-full text-4xl font-bold bg-transparent text-center focus:outline-none text-gray-900"
                                  value={data.land_size || ""}
                                  onChange={(e) => {
                                    const val =
                                      e.target.value === "" ? 0 : Number(e.target.value);
                                    setData({ ...data, land_size: Math.max(0, val) });
                                  }}
                                />
                                <div className="text-center text-gray-500 font-bold mt-1 uppercase text-xs tracking-widest">
                                  {data.land_unit || "..."}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  const increment =
                                    data.land_unit === "Acres" || data.land_unit === "Hectare"
                                      ? 0.5
                                      : 1;
                                  setData({
                                    ...data,
                                    land_size: Number(data.land_size) + increment,
                                  });
                                }}
                                className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:border-green-500 hover:text-green-600 hover:bg-green-50 shadow-sm transition-all shrink-0 active:scale-95"
                              >
                                <span className="text-2xl font-medium">+</span>
                              </button>
                            </div>

                            {Number(data.land_size) <= 0 && (
                              <p className="text-red-500 text-xs font-semibold mt-4 text-center">
                                {t(
                                  "onboarding.step4.error",
                                  "Please enter the approximate land area."
                                )}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-auto pt-4 border-t border-gray-100 shrink-0">
                        <Button
                          size="lg"
                          className="w-full rounded-2xl shadow-md py-6 text-lg bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => void handleFinish()}
                          disabled={
                            !data.land_unit.trim() ||
                            !data.land_size ||
                            Number(data.land_size) <= 0 ||
                            isSaving
                          }
                        >
                          {isSaving ? (
                            <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                          ) : (
                            t("onboarding.btn.finish")
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showCancelModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => !isCancelling && setShowCancelModal(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cancel-dialog-title"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-sm z-50 flex flex-col items-center text-center border border-gray-100"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 text-red-500">
                <AlertCircle size={32} strokeWidth={2} />
              </div>
              <h2 id="cancel-dialog-title" className="text-2xl font-bold text-gray-900 mb-2">
                Cancel Setup?
              </h2>
              <p className="text-gray-500 mb-8">
                Your progress will be lost and you will need to verify your mobile number again next time.
              </p>

              <div className="flex flex-col gap-3 w-full">
                <Button
                  size="lg"
                  className="w-full bg-red-500 hover:bg-red-600 font-semibold py-6 rounded-2xl shadow-sm text-lg text-white"
                  onClick={confirmCancel}
                  disabled={isCancelling}
                >
                  {isCancelling ? "Cancelling..." : "Yes, Cancel"}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full font-semibold py-6 rounded-2xl border-2 border-gray-200 text-gray-700 hover:bg-gray-50 text-lg"
                  onClick={() => setShowCancelModal(false)}
                  disabled={isCancelling}
                >
                  No, Continue Setup
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
