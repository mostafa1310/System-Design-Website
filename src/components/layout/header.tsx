"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Search,
  User,
  Clock,
  MessageSquare,
  Award,
  Megaphone,
  Check,
} from "lucide-react";
import { cn, formatTimeAgo } from "@/lib/utils";
import { mockNotifications } from "@/lib/mock-data";
import type { Notification } from "@/lib/types";

const typeIcons: Record<Notification["type"], React.ElementType> = {
  deadline: Clock,
  grade: Award,
  message: MessageSquare,
  announcement: Megaphone,
};

const typeColors: Record<Notification["type"], string> = {
  deadline: "text-warning bg-badge-yellow",
  grade: "text-success bg-badge-green",
  message: "text-secondary bg-badge-blue",
  announcement: "text-primary bg-badge-green",
};

interface HeaderProps {
  title?: string;
  onMenuClick?: () => void;
}

export default function Header({ title = "Dashboard", onMenuClick }: HeaderProps) {
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [now, setNow] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Update the "now" timestamp in an effect (pure render)
  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    const timer = setTimeout(updateNow, 0);
    const interval = setInterval(updateNow, 60000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    return () => document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  // Fetch notifications from API
  useEffect(() => {
    async function fetchNotifications() {
      try {
        const res = await fetch("/api/notifications?userId=student-001");
        const isJson = res.headers.get("content-type")?.includes("application/json");
        if (res.ok && isJson) {
          const data = await res.json();
          if (data.notifications?.length) {
            setNotifications(data.notifications);
          }
        }
      } catch {
        // Fallback to mock data silently
      }
    }
    fetchNotifications();
  }, []);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    // Fire-and-forget API call
    fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markAll: true }),
    }).catch(() => {});
  }

  function handleNotificationClick(notification: Notification) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n))
    );
    setShowNotifications(false);
    // Navigate to linked page
    if (notification.link) {
      router.push(notification.link);
    }
    // Fire-and-forget API call
    fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notificationId: notification.id }),
    }).catch(() => {});
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/registration?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-card-border bg-header px-4 backdrop-blur-xl">
      {/* Left: Menu Toggle (Mobile) + Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-card-border bg-card/50 text-muted-foreground hover:text-foreground transition-all active:scale-95 lg:hidden"
            aria-label="Open menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          </button>
        )}
        <h2 className="truncate text-xl font-bold tracking-tight text-foreground">{title}</h2>
      </div>

      {/* Right: Search + Notifications + Avatar */}
      <div className="flex shrink-0 items-center gap-3">
        {/* Search — now functional, navigates to registration with search */}
        <form onSubmit={handleSearch} className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-64 rounded-lg border border-input-border bg-input pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
          />
        </form>

        {/* Notification Bell — M3 */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-card-border text-muted-foreground transition-all hover:bg-card-hover hover:text-foreground focus-ring"
            aria-label="Notifications"
            id="notification-bell"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-white animate-scale-in">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown — Responsive width and positioning */}
          {showNotifications && (
            <div className="absolute right-[-60px] sm:right-0 top-12 w-[calc(100vw-32px)] sm:w-80 z-50 rounded-xl border border-card-border bg-card shadow-2xl shadow-black/40 animate-slide-down">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-card-border px-4 py-3">
                <h3 className="text-sm font-semibold text-foreground">
                  Notifications
                </h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="flex items-center gap-1 text-xs text-primary hover:text-primary-hover transition-colors"
                  >
                    <Check className="h-3 w-3" />
                    Mark all read
                  </button>
                )}
              </div>

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                    <Bell className="mb-2 h-8 w-8 opacity-30" />
                    <p className="text-sm">No notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => {
                    const Icon = typeIcons[notification.type];
                    const color = typeColors[notification.type];
                    return (
                      <button
                        key={notification.id}
                        onClick={() => handleNotificationClick(notification)}
                        className={cn(
                          "flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-card-hover",
                          !notification.read && "bg-primary/5"
                        )}
                      >
                        <div
                          className={cn(
                            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                            color
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={cn(
                                "text-sm",
                                notification.read
                                  ? "text-muted"
                                  : "font-medium text-foreground"
                              )}
                            >
                              {notification.title}
                            </p>
                            {!notification.read && (
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted-foreground">
                            {notification.message}
                          </p>
                          <p className="mt-1 text-[10px] text-muted-foreground">
                            {now ? formatTimeAgo(notification.timestamp, now) : "..."}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar — links to dashboard */}
        <Link
          href="/dashboard"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary transition-all hover:bg-primary/30"
          aria-label="Go to dashboard"
        >
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
