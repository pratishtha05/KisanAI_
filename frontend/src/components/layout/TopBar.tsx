"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Globe, User, Plus, Menu, Sprout } from "lucide-react";
import { useLanguage, translateCropLabel } from "@/lib/LanguageContext";
import { useActiveCrop } from "@/lib/ActiveCropContext";
import { cn } from "@/lib/utils";

export function TopBar() {
  const { setLanguage, language, t } = useLanguage();
  const {
    crops,
    activeCrop,
    loadingCrops,
    setActiveCropById,
    openAddCropModal,
    setMobileNavOpen,
  } = useActiveCrop();

  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
    { code: "pa", label: "ਪੰਜਾਬੀ" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 px-3 md:px-5 h-14 flex items-center justify-between gap-3 shrink-0">
      {/* Left / Center: Mobile Menu Button + Excel-Style Crop Tabs + Add Button */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open menu"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 shrink-0"
        >
          <Menu size={18} />
        </button>

        <div
          className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar py-1 min-w-0"
          role="tablist"
          aria-label="Your crops"
        >
          {loadingCrops ? (
            <div className="h-8 w-24 animate-pulse rounded-lg bg-gray-100" />
          ) : (
            crops.map((crop) => {
              const isSelected = activeCrop?.id === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCropById(crop.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap transition-all shrink-0 border",
                    isSelected
                      ? "bg-green-50 text-green-800 border-green-300 border-b-2 border-b-green-600 font-bold shadow-xs"
                      : "bg-gray-50/70 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900 font-medium"
                  )}
                >
                  <Sprout
                    size={14}
                    className={isSelected ? "text-green-600" : "text-gray-400"}
                  />
                  <span>{translateCropLabel(crop.crop_name, language)}</span>
                </button>
              );
            })
          )}

          <button
            type="button"
            onClick={openAddCropModal}
            title={t("tabs.addCrop", "Add crop")}
            aria-label={t("tabs.addCrop", "Add crop")}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-dashed border-gray-300 bg-white text-gray-600 hover:border-green-600 hover:bg-green-50 hover:text-green-700 transition-colors shrink-0"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      {/* Top-Right Corner: Language Switcher (EN / HI / PA) + Profile Icon */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-700 bg-white shadow-xs border border-gray-200"
            aria-label="Change language"
          >
            <Globe size={18} className="text-gray-500" />
            <span className="text-xs font-semibold uppercase hidden sm:block">
              {language}
            </span>
          </button>

          {langOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    language === lang.code
                      ? "bg-green-50 text-green-700 font-bold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => {
                    setLanguage(lang.code);
                    setLangOpen(false);
                  }}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link href="/app/profile" aria-label={t("profile.title", "Profile Details")}>
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center hover:bg-green-200 transition-colors shadow-xs border border-green-200"
          >
            <User size={18} />
          </button>
        </Link>
      </div>
    </header>
  );
}
