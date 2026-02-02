import Sidebar from "@/components/layouts/Sidebar";
import TopBar from "@/components/layouts/TopBar";
import CommandPalette from "@/components/features/command-palette/CommandPalette";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      <CommandPalette />
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <TopBar />
        <div className="flex-1 px-8 py-6">
          <div className="mx-auto w-full max-w-[1280px]">{children}</div>
        </div>
      </div>
    </div>
  );
}
