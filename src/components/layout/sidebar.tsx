"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  MessageSquare,
  GraduationCap,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockStudent, mockMessages } from "@/lib/mock-data";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Registration",
    href: "/registration",
    icon: BookOpen,
  },
  {
    name: "Messages",
    href: "/messages",
    icon: MessageSquare,
  },
  {
    name: "Results",
    href: "/results",
    icon: GraduationCap,
  },
];

export default function Sidebar({ className, onNavClick }: { className?: string; onNavClick?: () => void }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const unreadMessages = mockMessages.filter(
    (m) => m.receiverId === "student-001" && m.status === "unread"
  ).length;

  function handleSignOut() {
    window.location.href = "/";
  }

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r transition-all duration-300 ease-in-out",
        "bg-sidebar border-sidebar-border",
        collapsed ? "w-[72px]" : "w-[260px]",
        className
      )}
    >
      {/* Logo Area */}
      <div className="flex h-16 items-center border-b border-sidebar-border px-4">
        <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden" onClick={onNavClick}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg gradient-primary">
            <ClipboardList className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in whitespace-nowrap">
              <h1 className="text-sm font-bold gradient-text">SHA System</h1>
              <p className="text-[10px] text-muted">Academic Portal</p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 custom-scrollbar">
        <p
          className={cn(
            "mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground transition-all",
            collapsed && "opacity-0 invisible h-0 mb-0"
          )}
        >
          Main Menu
        </p>
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const badge =
            item.name === "Messages" && unreadMessages > 0
              ? unreadMessages
              : undefined;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavClick}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-card-hover hover:text-foreground"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 h-6 w-[3.5px] -translate-y-1/2 rounded-r-full bg-primary" />
              )}
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0 transition-colors",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {!collapsed && (
                <span className="truncate whitespace-nowrap">{item.name}</span>
              )}
              {!collapsed && badge && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                  {badge}
                </span>
              )}
              {collapsed && badge && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground border-2 border-sidebar">
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle — Hidden on mobile as mobile uses overlay */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mx-3 mb-2 hidden lg:flex items-center justify-center rounded-lg border border-card-border py-2 text-muted-foreground transition-colors hover:bg-card-hover hover:text-foreground"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </button>

      {/* User Profile */}
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-xl bg-card-hover/30 p-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
            <User className="h-4 w-4" />
          </div>
          {!collapsed && (
            <div className="flex-1 overflow-hidden animate-fade-in">
              <p className="truncate text-sm font-medium text-foreground">
                {mockStudent.name}
              </p>
              <p className="truncate text-[10px] text-muted-foreground">
                {mockStudent.studentId}
              </p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={handleSignOut}
              className="shrink-0 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

