"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  Receipt,
  FileText,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/proposals", label: "Proposals", icon: FileText },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex h-screen flex-col border-r border-[var(--color-border)] bg-white transition-all",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div className={cn("flex items-center justify-between px-4 py-5", collapsed && "px-3")}>
        <div className={cn("flex items-center gap-2", collapsed && "justify-center")}>
          <div className="h-9 w-9 rounded-[var(--radius-md)] bg-[var(--color-primary)]/40" />
          {!collapsed ? (
            <div>
              <p className="text-sm font-semibold text-[var(--color-text)]">Notion CRM</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Workspace</p>
            </div>
          ) : null}
        </div>
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-secondary)] transition hover:bg-[var(--color-secondary)]/30"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
      <nav className={cn("flex-1 space-y-1 px-3", collapsed && "px-2")}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-secondary)]/30 hover:text-[var(--color-text)]",
                isActive &&
                  "bg-[var(--color-primary)]/30 text-[var(--color-text)] shadow-[var(--shadow-sm)]",
                collapsed && "justify-center px-2",
              )}
            >
              <Icon className="h-4 w-4" />
              {!collapsed ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>
      <div className={cn("border-t border-[var(--color-border)] p-4", collapsed && "p-3")}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={cn("flex w-full items-center gap-3", collapsed && "justify-center")}>
              <Avatar className="h-9 w-9">
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
              {!collapsed ? (
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-[var(--color-text)]">Avery Roberts</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">Creative Lead</p>
                </div>
              ) : null}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {!collapsed ? (
          <Button
            variant="outline"
            size="sm"
            className="mt-3 w-full text-xs"
          >
            Switch workspace
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
