"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Bot,
  Leaf,
  LogOut,
  CloudSun,
  Droplets,
  Landmark,
  FlaskConical,
  IndianRupee,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

import { Noto_Serif } from "next/font/google";
import { useLanguage } from "@/lib/LanguageContext";
import { useActiveCrop } from "@/lib/ActiveCropContext";

const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const SIDEBAR_COLLAPSED_KEY = "kisanai_sidebar_collapsed";

export function DesktopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const { mobileNavOpen, setMobileNavOpen } = useActiveCrop();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
        : null;
    if (saved === "true") {
      const timer = setTimeout(() => setCollapsed(true), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname, setMobileNavOpen]);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(next));
      }
      return next;
    });
  };

  const navItems = [
    {
      href: "/app",
      icon: Home,
      label: t("nav.home", "Home"),
    },
    {
      href: "/app/weather",
      icon: CloudSun,
      label: t("nav.weather", "Weather"),
    },
    {
      href: "/app/irrigation",
      icon: Droplets,
      label: t("nav.irrigation", "Irrigation Planner"),
    },
    {
      href: "/app/fertilizer",
      icon: FlaskConical,
      label: t("nav.fertilizer", "Fertilizer Planner"),
    },
    {
      href: "/app/mandi",
      icon: IndianRupee,
      label: t("nav.mandi", "Mandi Prices"),
    },
    {
      href: "/app/farm-advisor",
      icon: Bot,
      label: t("nav.advisor", "Ask KisanAI"),
    },
    {
      href: "/app/disease-detection",
      icon: Leaf,
      label: t("nav.health", "Crop Health"),
    },
    {
      href: "/app/schemes",
      icon: Landmark,
      label: t("nav.schemes", "Schemes"),
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("profile_complete");
    localStorage.removeItem("kisanai_active_crop_id");
    router.push("/");
  };

  const renderLinks = (isCollapsed: boolean) => (
    <nav className="flex-1 space-y-1">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/app" && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            title={isCollapsed ? item.label : undefined}
            className={cn(
              "group relative flex items-center rounded-xl transition-colors font-medium",
              isCollapsed ? "justify-center px-2 py-3" : "gap-3 px-4 py-3",
              isActive
                ? "bg-green-50 text-green-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
          >
            <item.icon
              size={20}
              className={cn(
                "shrink-0",
                isActive ? "text-green-600" : "text-gray-400 group-hover:text-gray-600"
              )}
            />

            {!isCollapsed && <span className="truncate">{item.label}</span>}

            {isCollapsed && (
              <span className="pointer-events-none absolute left-full ml-3 z-50 hidden whitespace-nowrap rounded-lg bg-gray-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-md group-hover:block">
                {item.label}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-gray-200 bg-white h-screen sticky top-0 transition-all duration-200 shrink-0",
          collapsed ? "w-20 p-3" : "w-64 p-4"
        )}
      >
        <div
          className={cn(
            "flex items-center mb-5 pt-2",
            collapsed ? "flex-col gap-3 justify-center" : "justify-between px-2"
          )}
        >
          <Link
            href="/app"
            className="flex items-center gap-2 overflow-hidden"
            title="KisanAI"
          >
            <Leaf className="text-green-700 shrink-0" size={26} />
            {!collapsed && (
              <span
                className={`${serif.className} font-bold text-2xl tracking-tight text-green-900`}
              >
                KisanAI
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleCollapse}
            aria-label={collapsed ? t("nav.expand", "Expand sidebar") : t("nav.collapse", "Collapse sidebar")}
            title={collapsed ? t("nav.expand", "Expand sidebar") : t("nav.collapse", "Collapse sidebar")}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        {renderLinks(collapsed)}

        <div className="border-t border-gray-100 pt-3">
          <button
            onClick={handleLogout}
            title={collapsed ? t("nav.logout", "Logout") : undefined}
            className={cn(
              "group relative flex items-center rounded-xl transition-colors font-medium text-red-600 hover:bg-red-50 w-full",
              collapsed ? "justify-center px-2 py-3" : "gap-3 px-4 py-3 text-left"
            )}
          >
            <LogOut size={20} className="shrink-0" />
            {!collapsed && <span>{t("nav.logout", "Logout")}</span>}
            {collapsed && (
              <span className="pointer-events-none absolute left-full ml-3 z-50 hidden whitespace-nowrap rounded-lg bg-gray-900 px-2.5 py-1.5 text-xs font-semibold text-white shadow-md group-hover:block">
                {t("nav.logout", "Logout")}
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Drawer"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[82vw] flex-col bg-white h-full p-4 shadow-2xl border-r border-gray-200">
            <div className="flex items-center justify-between px-2 py-3 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Leaf className="text-green-700" size={26} />
                <span
                  className={`${serif.className} font-bold text-2xl tracking-tight text-green-900`}
                >
                  KisanAI
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {renderLinks(false)}

            <div className="border-t border-gray-100 pt-3">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-red-600 hover:bg-red-50 w-full text-left"
              >
                <LogOut size={20} />
                {t("nav.logout", "Logout")}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
