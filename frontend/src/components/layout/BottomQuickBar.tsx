"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Mic } from "lucide-react";
import { useActiveCrop } from "@/lib/ActiveCropContext";
import { useLanguage } from "@/lib/LanguageContext";
import { cn } from "@/lib/utils";

export function BottomQuickBar() {
  const pathname = usePathname();
  const { activeCrop } = useActiveCrop();
  const { t } = useLanguage();

  const cropQuery = activeCrop?.crop_name
    ? `?crop=${encodeURIComponent(activeCrop.crop_name)}`
    : "";
  const advisorQuery = activeCrop?.id
    ? `?voice=1&cropId=${activeCrop.id}`
    : "?voice=1";

  const isDiseaseActive = pathname.startsWith("/app/disease-detection");
  const isAdvisorActive = pathname.startsWith("/app/farm-advisor");

  return (
    <div className="sticky bottom-3 z-30 flex justify-center pointer-events-none px-4 mt-auto pb-1">
      <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/95 backdrop-blur-md p-1 shadow-md">
        <Link
          href={`/app/disease-detection${cropQuery}`}
          title={t("quick.scanCrop", "Scan Crop")}
          aria-label={t("quick.scanCrop", "Scan Crop")}
          className={cn(
            "flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
            isDiseaseActive
              ? "bg-green-600 text-white shadow-xs"
              : "text-gray-700 hover:bg-green-50 hover:text-green-700"
          )}
        >
          <Camera size={17} />
          <span className="hidden sm:inline">{t("quick.scanCrop", "Scan Crop")}</span>
        </Link>

        <div className="h-4 w-px bg-gray-200" aria-hidden />

        <Link
          href={`/app/farm-advisor${advisorQuery}`}
          title={t("quick.voiceAdvisor", "Voice Advisor")}
          aria-label={t("quick.voiceAdvisor", "Voice Advisor")}
          className={cn(
            "flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all",
            isAdvisorActive
              ? "bg-green-600 text-white shadow-xs"
              : "text-gray-700 hover:bg-green-50 hover:text-green-700"
          )}
        >
          <Mic size={17} />
          <span className="hidden sm:inline">{t("quick.voiceAdvisor", "Voice Advisor")}</span>
        </Link>
      </div>
    </div>
  );
}
