"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Loader2, Edit2, Check, User, Sprout, Plus, Trash2 } from "lucide-react";
import api from "@/lib/api";
import {
  translateCropLabel,
  translateStageLabel,
  useLanguage,
} from "@/lib/LanguageContext";
import { FarmerCrop, useActiveCrop } from "@/lib/ActiveCropContext";

const ALLOWED_CROPS = [
  "Apple",
  "Maize",
  "Potato",
  "Rice",
  "Sugarcane",
  "Tea",
  "Wheat",
] as const;

interface EditableCrop {
  id?: number;
  crop_name: string;
  sowing_date: string;
  land_area: string;
  soil_type?: string | null;
  stage_name?: string;
  days_after_sowing?: number;
  progress_pct?: number;
}

export default function MyProfile() {
  const { t, language } = useLanguage();
  const { refreshCrops } = useActiveCrop();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const todayStr = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    state: "",
    district: "",
    village: "",
  });

  const [cropsList, setCropsList] = useState<EditableCrop[]>([]);
  const [removedCropIds, setRemovedCropIds] = useState<number[]>([]);

  const loadProfileData = useCallback(async () => {
    try {
      const [p, c] = await Promise.all([
        api.get("/users/profile").catch(() => null),
        api.get<FarmerCrop[]>("/crops").catch(() => null),
      ]);

      setFormData({
        name: p?.data?.name || "",
        state: p?.data?.state || "",
        district: p?.data?.district || "",
        village: p?.data?.village || "",
      });

      const fetchedCrops = Array.isArray(c?.data) ? c.data : [];
      setCropsList(
        fetchedCrops.map((crop) => ({
          id: crop.id,
          crop_name: crop.crop_name || "Wheat",
          sowing_date: crop.sowing_date ? String(crop.sowing_date).slice(0, 10) : todayStr,
          land_area: String(crop.land_area ?? 1),
          soil_type: crop.soil_type,
          stage_name: crop.stage_name,
          days_after_sowing: crop.days_after_sowing,
          progress_pct: crop.progress_pct,
        }))
      );
      setRemovedCropIds([]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [todayStr]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadProfileData();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadProfileData]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.post("/users/profile", formData);

      for (const id of removedCropIds) {
        await api.delete(`/crops/${id}`).catch(console.error);
      }

      for (const crop of cropsList) {
        const parsedArea = Math.max(0.1, parseFloat(crop.land_area) || 1);
        if (crop.id) {
          await api
            .put(`/crops/${crop.id}`, {
              crop_name: crop.crop_name || "Wheat",
              sowing_date: crop.sowing_date || todayStr,
              land_area: parsedArea,
              land_unit: "Acres",
            })
            .catch(console.error);
        } else {
          await api
            .post("/crops", {
              crop_name: crop.crop_name || "Wheat",
              sowing_date: crop.sowing_date || todayStr,
              land_area: parsedArea,
              land_unit: "Acres",
            })
            .catch(console.error);
        }
      }

      await loadProfileData();
      await refreshCrops();
      setIsEditing(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const updateCrop = (index: number, field: keyof EditableCrop, value: string) => {
    setCropsList((prev) =>
      prev.map((c, i) => (i === index ? { ...c, [field]: value } : c))
    );
  };

  const addCrop = () => {
    setCropsList((prev) => [
      ...prev,
      { crop_name: "Wheat", sowing_date: todayStr, land_area: "2" },
    ]);
  };

  const removeCrop = (index: number) => {
    const target = cropsList[index];
    if (target?.id) {
      setRemovedCropIds((prev) => [...prev, target.id as number]);
    }
    setCropsList((prev) => prev.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-4 md:px-6 md:py-5">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-5 border-b border-gray-200 pb-3.5">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            {t("profile.title", "Profile Details")}
          </h1>
          <p className="text-xs md:text-sm text-gray-500 font-medium mt-0.5">
            {t("profile.subtitle", "Manage your personal and farm information")}
          </p>
        </div>

        {!isEditing ? (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            size="sm"
            className="rounded-xl shadow-sm bg-white hover:bg-gray-50 font-bold px-5 border-gray-200 text-gray-800"
          >
            <Edit2 size={15} className="mr-1.5" /> {t("profile.edit", "Edit")}
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setIsEditing(false);
                void loadProfileData();
              }}
              variant="ghost"
              size="sm"
              className="rounded-xl font-bold text-gray-500"
            >
              {t("profile.cancel", "Cancel")}
            </Button>
            <Button
              onClick={() => void handleSave()}
              size="sm"
              className="rounded-xl bg-green-600 hover:bg-green-700 shadow-sm font-bold px-5"
              disabled={isSaving}
            >
              {isSaving ? (
                <Loader2 size={15} className="animate-spin mr-1.5" />
              ) : (
                <Check size={15} className="mr-1.5" />
              )}
              {t("profile.save", "Save")}
            </Button>
          </div>
        )}
      </div>

      {/* Horizontal Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Personal Information */}
        <section className="lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
            <span className="w-8 h-8 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
              <User size={17} />
            </span>
            <h2 className="text-base font-bold text-gray-900">
              {t("profile.personal", "Personal Information")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <Field
                label={t("profile.fullname", "Full Name")}
                value={formData.name}
                isEditing={isEditing}
                onChange={(v) => setFormData({ ...formData, name: v })}
                placeholder="Your Name"
                t={t}
              />
            </div>
            <Field
              label={t("profile.village", "Village")}
              value={formData.village}
              isEditing={isEditing}
              onChange={(v) => setFormData({ ...formData, village: v })}
              placeholder="Your Village"
              t={t}
            />
            <Field
              label={t("profile.district", "District")}
              value={formData.district}
              isEditing={isEditing}
              onChange={(v) => setFormData({ ...formData, district: v })}
              placeholder="Your District"
              t={t}
            />
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <Field
                label={t("profile.state", "State")}
                value={formData.state}
                isEditing={isEditing}
                onChange={(v) => setFormData({ ...formData, state: v })}
                placeholder="Your State"
                t={t}
              />
            </div>
          </div>
        </section>

        {/* Right: Farm Portfolio (Synced with Registration & Crop Tabs) */}
        <section className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
                <Sprout size={17} />
              </span>
              <h2 className="text-base font-bold text-gray-900">
                {t("profile.portfolio", "Farm Portfolio")}
              </h2>
              {cropsList.length > 0 && (
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
                  {cropsList.length}
                </span>
              )}
            </div>
            {isEditing && (
              <button
                type="button"
                onClick={addCrop}
                className="text-green-700 font-bold text-xs md:text-sm inline-flex items-center px-3 py-1.5 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
              >
                <Plus size={15} className="mr-1" /> {t("profile.addcrop", "Add Crop")}
              </button>
            )}
          </div>

          {cropsList.length === 0 ? (
            <div className="text-gray-400 text-center py-10 text-sm font-medium bg-gray-50 rounded-xl border border-dashed border-gray-200">
              {t("profile.nocrops", "No crops added yet.")}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cropsList.map((crop, idx) => (
                <div
                  key={crop.id ?? `new-${idx}`}
                  className="bg-gray-50/70 border border-gray-200 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-green-100 text-green-800 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border border-green-200 uppercase tracking-wider">
                      {t("profile.crop_label", "Crop")} {idx + 1}
                    </span>

                    {isEditing && cropsList.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => removeCrop(idx)}
                        aria-label={t("profile.remove", "Remove")}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 px-2 py-0.5 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={13} /> {t("profile.remove", "Remove")}
                      </button>
                    ) : !isEditing && crop.stage_name ? (
                      <span className="text-xs font-bold text-green-800 truncate">
                        {translateStageLabel(crop.stage_name, language)}
                        {crop.days_after_sowing ? ` · ${t("dash.day", "Day")} ${crop.days_after_sowing}` : ""}
                      </span>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">
                        {t("profile.cropname", "Crop Name")}
                      </label>
                      {isEditing ? (
                        <select
                          value={crop.crop_name}
                          onChange={(e) => updateCrop(idx, "crop_name", e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-gray-900 font-semibold text-sm shadow-sm"
                        >
                          {ALLOWED_CROPS.map((cName) => (
                            <option key={cName} value={cName}>
                              {translateCropLabel(cName, language)}
                            </option>
                          ))}
                          {!ALLOWED_CROPS.includes(
                            crop.crop_name as (typeof ALLOWED_CROPS)[number]
                          ) &&
                            crop.crop_name && (
                              <option value={crop.crop_name}>
                                {translateCropLabel(crop.crop_name, language)}
                              </option>
                            )}
                        </select>
                      ) : (
                        <div className="text-gray-900 font-bold text-sm pb-1 border-b border-gray-200/70 min-h-[24px]">
                          {crop.crop_name ? (
                            translateCropLabel(crop.crop_name, language)
                          ) : (
                            <span className="text-gray-400 font-normal italic">
                              {t("profile.notspecified", "Not specified")}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <Field
                      label={t("profile.landsize", "Land Size (Acres)")}
                      type="number"
                      value={crop.land_area}
                      isEditing={isEditing}
                      onChange={(v) => updateCrop(idx, "land_area", v)}
                      placeholder="e.g. 5"
                      t={t}
                    />

                    <div>
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">
                        {t("profile.sowingdate", "Sowing Date")}
                      </label>
                      {isEditing ? (
                        <input
                          type="date"
                          value={crop.sowing_date}
                          max={todayStr}
                          onChange={(e) => updateCrop(idx, "sowing_date", e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-gray-900 font-semibold text-sm shadow-sm"
                        />
                      ) : (
                        <div className="text-gray-900 font-bold text-sm pb-1 border-b border-gray-200/70 min-h-[24px]">
                          {crop.sowing_date || (
                            <span className="text-gray-400 font-normal italic">
                              {t("profile.notspecified", "Not specified")}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">
                        {t("profile.stage", "Current Stage")}
                      </label>
                      <div className="text-gray-900 font-bold text-sm pb-1 border-b border-gray-200/70 min-h-[24px] truncate">
                        {crop.stage_name ? (
                          `${translateStageLabel(crop.stage_name, language)}${
                            crop.progress_pct != null ? ` (${crop.progress_pct}%)` : ""
                          }`
                        ) : (
                          <span className="text-gray-400 font-normal italic">
                            {t("profile.notspecified", "Not specified")}
                          </span>
                        )}
                      </div>
                    </div>

                    {crop.soil_type && crop.soil_type.toLowerCase() !== "unknown" && (
                      <div className="col-span-2">
                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">
                          {t("profile.soiltype", "Soil Type")}
                        </label>
                        <div className="text-gray-900 font-bold text-sm pb-1 border-b border-gray-200/70 min-h-[24px]">
                          {crop.soil_type}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string | number | undefined;
  isEditing: boolean;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  t: (key: string, fallback?: string) => string;
}

function Field({
  label,
  value,
  isEditing,
  onChange,
  type = "text",
  placeholder = "",
  t,
}: FieldProps) {
  return (
    <div>
      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">
        {label}
      </label>
      {isEditing ? (
        <input
          type={type}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-gray-900 font-semibold text-sm shadow-sm"
        />
      ) : (
        <div className="text-gray-900 font-bold text-sm pb-1 border-b border-gray-200/70 min-h-[24px]">
          {value || (
            <span className="text-gray-400 font-normal italic">
              {t("profile.notspecified", "Not specified")}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
