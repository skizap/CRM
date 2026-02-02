"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Plus,
  Receipt,
  Search,
  Settings,
  Users,
} from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  category: "navigation" | "actions";
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const commands: Command[] = [
    {
      id: "dashboard",
      label: "Go to Dashboard",
      icon: LayoutDashboard,
      action: () => router.push("/dashboard"),
      category: "navigation",
    },
    {
      id: "analytics",
      label: "Go to Analytics",
      icon: BarChart3,
      action: () => router.push("/analytics"),
      category: "navigation",
    },
    {
      id: "projects",
      label: "Go to Projects",
      icon: FolderKanban,
      action: () => router.push("/projects"),
      category: "navigation",
    },
    {
      id: "proposals",
      label: "Go to Proposals",
      icon: FileText,
      action: () => router.push("/proposals"),
      category: "navigation",
    },
    {
      id: "invoices",
      label: "Go to Invoices",
      icon: Receipt,
      action: () => router.push("/invoices"),
      category: "navigation",
    },
    {
      id: "clients",
      label: "Go to Clients",
      icon: Users,
      action: () => router.push("/clients"),
      category: "navigation",
    },
    {
      id: "settings",
      label: "Go to Settings",
      icon: Settings,
      action: () => router.push("/settings"),
      category: "navigation",
    },
    {
      id: "new-project",
      label: "New project",
      icon: Plus,
      action: () => console.log("New project"),
      category: "actions",
    },
    {
      id: "create-invoice",
      label: "Create invoice",
      icon: Plus,
      action: () => console.log("Create invoice"),
      category: "actions",
    },
    {
      id: "add-client",
      label: "Add client",
      icon: Plus,
      action: () => console.log("Add client"),
      category: "actions",
    },
    {
      id: "notifications",
      label: "View notifications",
      icon: Bell,
      action: () => console.log("View notifications"),
      category: "actions",
    },
  ];

  const filteredCommands = commands.filter((command) =>
    command.label.toLowerCase().includes(search.toLowerCase()),
  );

  const navigationCommands = filteredCommands.filter((c) => c.category === "navigation");
  const actionCommands = filteredCommands.filter((c) => c.category === "actions");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const handleCommandSelect = (command: Command) => {
    command.action();
    setOpen(false);
    setSearch("");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="top" className="mx-auto max-w-2xl p-0">
        <div className="flex flex-col">
          <div className="relative border-b border-[var(--color-border)] p-4">
            <Search className="absolute left-7 top-7 h-4 w-4 text-[var(--color-text-secondary)]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a command or search..."
              className="pl-9"
              autoFocus
            />
          </div>
          <div className="max-h-[400px] overflow-y-auto p-2">
            {navigationCommands.length > 0 && (
              <div className="mb-4">
                <p className="mb-2 px-2 text-xs font-medium text-[var(--color-text-secondary)]">
                  Navigation
                </p>
                <div className="space-y-1">
                  {navigationCommands.map((command) => {
                    const Icon = command.icon;
                    return (
                      <button
                        key={command.id}
                        onClick={() => handleCommandSelect(command)}
                        className="flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-secondary)]/30"
                      >
                        <Icon className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span>{command.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {actionCommands.length > 0 && (
              <div>
                <p className="mb-2 px-2 text-xs font-medium text-[var(--color-text-secondary)]">
                  Actions
                </p>
                <div className="space-y-1">
                  {actionCommands.map((command) => {
                    const Icon = command.icon;
                    return (
                      <button
                        key={command.id}
                        onClick={() => handleCommandSelect(command)}
                        className="flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-secondary)]/30"
                      >
                        <Icon className="h-4 w-4 text-[var(--color-text-secondary)]" />
                        <span>{command.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {filteredCommands.length === 0 && (
              <div className="py-8 text-center text-sm text-[var(--color-text-secondary)]">
                No results found
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
