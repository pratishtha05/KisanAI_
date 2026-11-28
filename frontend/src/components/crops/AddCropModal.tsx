"use client";

import React, { useState } from "react";
import { X, Sprout, Calendar, Maximize2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useActiveCrop } from "@/lib/ActiveCropContext";
import { useLanguage, translateCropLabel } from "@/lib/LanguageContext";

const CROP_OPTIONS = [
  "Wheat",
  "Rice",
  "Corn/Maize",
  "Potato",
  "Tomato",
  "Sugarcane",
  "Cotton",
  "Mustard",
  "Apple",
  "Tea",
  "Cassava",
  "Soybean",
  "Onion",
];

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

export function AddCropModal() {
  const { isAddCropOpen, closeAddCropModal, addCrop } = useActiveCrop();
  const { t, language } = useLanguage();

  const today = new Date();
  const todayLocalStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;

  const [cropName, setCropName] = useState("Wheat");
  const [customCrop, setCustomCrop] = useState("");
  const [dateMode, setDateMode] = useState<"exact" | "approx">("exact");
  const [sowingDate, setSowingDate] = useState(todayLocalStr);
  const [sowingPeriod, setSowingPeriod] = useState<"early" | "mid" | "late">("mid");
  const [sowingMonth, setSowingMonth] = useState(currentMonth);
  const [sowingYear, setSowingYear] = useState(currentYear);
  const [landArea, setLandArea] = useState("2");
  const [landUnit, setLandUnit] = useState("Acres");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!isAddCropOpen) return null;

  const finalCropName = cropName === "__custom__" ? customCrop.trim() : cropName;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!finalCropName) {
      setError(t("cropModal.errCrop", "Please select or enter a crop name."));
      return;
    }

    const parsedArea = Number(landArea);
    if (!parsedArea || parsedArea <= 0) {
      setError(t("cropModal.errArea", "Please enter a valid land size."));
      return;
    }

    setSaving(true);
    try {
      await addCrop({
        crop_name: finalCropName,
        sowing_date: dateMode === "exact" ? sowingDate : null,
        sowing_period: dateMode === "approx" ? sowingPeriod : null,
        sowing_month: dateMode === "approx" ? sowingMonth : null,
        sowing_year: dateMode === "approx" ? sowingYear : null,
        land_area: parsedArea,
        land_unit: landUnit,
      });
      closeAddCropModal();
      setCustomCrop("");
      setError("");
    } catch (err) {
      console.error("Failed to add crop:", err);
      setError(t("cropModal.errSave", "Could not save crop right now. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
      onClick={() => !saving && closeAddCropModal()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-crop-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
              <Sprout size={19} />
            </div>
            <div>
              <h2 id="add-crop-modal-title" className="text-lg font-bold text-gray-900">
                {t("cropModal.title", "Add New Crop")}
              </h2>
              <p className="text-xs text-gray-500">
                {t("cropModal.subtitle", "Creates a dedicated tab for this crop")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAddCropModal}
            disabled={saving}
            aria-label="Close"
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
              {t("cropModal.cropName", "Crop Name")}
            </label>
            <select
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-100"
            >
              {CROP_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  {translateCropLabel(c, language)}
                </option>
              ))}
              <option value="__custom__">{t("cropModal.otherCrop", "Other Crop...")}</option>
            </select>

            {cropName === "__custom__" && (
              <input
                type="text"
                value={customCrop}
                onChange={(e) => setCustomCrop(e.target.value)}
                placeholder={t("cropModal.otherPlaceholder", "Enter crop name (e.g. Barley)")}
                className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-100"
                autoFocus
              />
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500">
                <Calendar size={13} /> {t("cropModal.sowingDate", "Sowing Date")}
              </label>
              <div className="inline-flex rounded-lg bg-gray-100 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setDateMode("exact")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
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
                  className={`px-2.5 py-1 rounded-md transition-colors ${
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
                max={todayLocalStr}
                onChange={(e) => setSowingDate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-100"
              />
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2">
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
                        className={`rounded-xl border py-2 text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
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
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={sowingMonth}
                    onChange={(e) => {
                      const nextMonth = Number(e.target.value);
                      setSowingMonth(nextMonth);
                      const periodDay = sowingPeriod === "early" ? 5 : sowingPeriod === "late" ? 25 : 15;
                      if (sowingYear === currentYear && nextMonth === currentMonth && periodDay > today.getDate()) {
                        setSowingPeriod(today.getDate() >= 15 ? "mid" : "early");
                      }
                    }}
                    className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-800 focus:border-green-600 focus:outline-none"
                  >
                    {MONTHS.filter(
                      (m) => sowingYear < currentYear || m.value <= currentMonth
                    ).map((m) => (
                      <option key={m.value} value={m.value}>
                        {language === "hi" ? m.hi : language === "pa" ? m.pa : m.en}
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
                    className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-800 focus:border-green-600 focus:outline-none"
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

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
              <Maximize2 size={13} /> {t("cropModal.landSize", "Land Size")}
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={landArea}
                onChange={(e) => setLandArea(e.target.value)}
                placeholder="e.g. 2.5"
                className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-gray-900 focus:border-green-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-100"
              />
              <select
                value={landUnit}
                onChange={(e) => setLandUnit(e.target.value)}
                className="w-28 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm font-semibold text-gray-800 focus:border-green-600 focus:outline-none"
              >
                <option value="Acres">{t("onboarding.unit.acres", "Acres")}</option>
                <option value="Hectare">{t("onboarding.unit.hectare", "Hectare")}</option>
                <option value="Bigha">{t("onboarding.unit.bigha", "Bigha")}</option>
                <option value="Kanal">{t("onboarding.unit.kanal", "Kanal")}</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={closeAddCropModal}
              disabled={saving}
              className="rounded-xl text-gray-600"
            >
              {t("cropModal.cancel", "Cancel")}
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold px-5"
            >
              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" />
                  {t("cropModal.saving", "Adding...")}
                </>
              ) : (
                t("cropModal.submit", "Add Crop")
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
