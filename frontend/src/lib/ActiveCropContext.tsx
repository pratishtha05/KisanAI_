"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api from "@/lib/api";

export interface FarmerCrop {
  id: number;
  farmer_id: number;
  farm_id: number | null;
  crop_name: string;
  sowing_date: string | null;
  stage_offset_days: number;
  land_area: number;
  land_unit: string | null;
  soil_type: string | null;
  irrigation_source: string | null;
  latitude: number | null;
  longitude: number | null;
  created_at?: string | null;
  days_after_sowing: number;
  stage_name: string;
  total_duration_days: number;
  progress_pct: number;
}

export interface CreateCropPayload {
  crop_name: string;
  sowing_date?: string | null;
  sowing_period?: "early" | "mid" | "late" | null;
  sowing_month?: number | null;
  sowing_year?: number | null;
  stage_offset_days?: number;
  land_area: number;
  land_unit?: string;
}

interface ActiveCropContextType {
  crops: FarmerCrop[];
  activeCrop: FarmerCrop | null;
  loadingCrops: boolean;
  setActiveCropById: (id: number) => void;
  refreshCrops: () => Promise<void>;
  addCrop: (payload: CreateCropPayload) => Promise<FarmerCrop>;
  isAddCropOpen: boolean;
  openAddCropModal: () => void;
  closeAddCropModal: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ACTIVE_CROP_STORAGE_KEY = "kisanai_active_crop_id";

const ActiveCropContext = createContext<ActiveCropContextType>({
  crops: [],
  activeCrop: null,
  loadingCrops: true,
  setActiveCropById: () => {},
  refreshCrops: async () => {},
  addCrop: async () => {
    throw new Error("ActiveCropProvider not mounted");
  },
  isAddCropOpen: false,
  openAddCropModal: () => {},
  closeAddCropModal: () => {},
  mobileNavOpen: false,
  setMobileNavOpen: () => {},
});

export function ActiveCropProvider({ children }: { children: React.ReactNode }) {
  const [crops, setCrops] = useState<FarmerCrop[]>([]);
  const [activeCropId, setActiveCropId] = useState<number | null>(null);
  const [loadingCrops, setLoadingCrops] = useState(true);
  const [isAddCropOpen, setIsAddCropOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const refreshCrops = useCallback(async () => {
    try {
      const res = await api.get<FarmerCrop[]>("/crops");
      const list = Array.isArray(res.data) ? res.data : [];
      setCrops(list);

      if (list.length === 0) {
        setActiveCropId(null);
        return;
      }

      setActiveCropId((prevId) => {
        if (prevId !== null && list.some((c) => c.id === prevId)) {
          return prevId;
        }
        const savedRaw =
          typeof window !== "undefined"
            ? localStorage.getItem(ACTIVE_CROP_STORAGE_KEY)
            : null;
        const savedId = savedRaw ? Number(savedRaw) : NaN;
        if (!Number.isNaN(savedId) && list.some((c) => c.id === savedId)) {
          return savedId;
        }
        const firstId = list[0].id;
        if (typeof window !== "undefined") {
          localStorage.setItem(ACTIVE_CROP_STORAGE_KEY, String(firstId));
        }
        return firstId;
      });
    } catch (err) {
      console.error("Failed to fetch farmer crops:", err);
    } finally {
      setLoadingCrops(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await api.get<FarmerCrop[]>("/crops");
        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : [];
        setCrops(list);
        if (list.length === 0) {
          setActiveCropId(null);
          return;
        }
        setActiveCropId((prevId) => {
          if (prevId !== null && list.some((c) => c.id === prevId)) return prevId;
          const savedRaw =
            typeof window !== "undefined" ? localStorage.getItem(ACTIVE_CROP_STORAGE_KEY) : null;
          const savedId = savedRaw ? Number(savedRaw) : NaN;
          if (!Number.isNaN(savedId) && list.some((c) => c.id === savedId)) return savedId;
          const firstId = list[0].id;
          if (typeof window !== "undefined") localStorage.setItem(ACTIVE_CROP_STORAGE_KEY, String(firstId));
          return firstId;
        });
      } catch (err) {
        console.error("Failed to fetch farmer crops:", err);
      } finally {
        if (active) setLoadingCrops(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const setActiveCropById = useCallback((id: number) => {
    setActiveCropId(id);
    if (typeof window !== "undefined") {
      localStorage.setItem(ACTIVE_CROP_STORAGE_KEY, String(id));
    }
  }, []);

  const addCrop = useCallback(async (payload: CreateCropPayload): Promise<FarmerCrop> => {
    const res = await api.post<FarmerCrop>("/crops", payload);
    const created = res.data;
    setCrops((prev) => [...prev, created]);
    setActiveCropId(created.id);
    if (typeof window !== "undefined") {
      localStorage.setItem(ACTIVE_CROP_STORAGE_KEY, String(created.id));
    }
    return created;
  }, []);

  const activeCrop = useMemo(() => {
    if (crops.length === 0) return null;
    return crops.find((c) => c.id === activeCropId) ?? crops[0];
  }, [crops, activeCropId]);

  const openAddCropModal = useCallback(() => setIsAddCropOpen(true), []);
  const closeAddCropModal = useCallback(() => setIsAddCropOpen(false), []);

  return (
    <ActiveCropContext.Provider
      value={{
        crops,
        activeCrop,
        loadingCrops,
        setActiveCropById,
        refreshCrops,
        addCrop,
        isAddCropOpen,
        openAddCropModal,
        closeAddCropModal,
        mobileNavOpen,
        setMobileNavOpen,
      }}
    >
      {children}
    </ActiveCropContext.Provider>
  );
}

export const useActiveCrop = () => useContext(ActiveCropContext);
