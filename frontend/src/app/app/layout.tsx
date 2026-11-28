import { DesktopNav } from "@/components/layout/DesktopNav";
import { TopBar } from "@/components/layout/TopBar";
import { BottomQuickBar } from "@/components/layout/BottomQuickBar";
import { AddCropModal } from "@/components/crops/AddCropModal";
import { ActiveCropProvider } from "@/lib/ActiveCropContext";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ActiveCropProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        <DesktopNav />
        <main className="flex-1 h-full overflow-y-auto w-full relative flex flex-col">
          <TopBar />
          <div className="flex-1 flex flex-col w-full pb-2">
            {children}
          </div>
          <BottomQuickBar />
        </main>
        <AddCropModal />
      </div>
    </ActiveCropProvider>
  );
}
