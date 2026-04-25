"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare, ChevronRight, User } from "lucide-react";
import { cn, formatTimeAgo } from "@/lib/utils";
import { mockMessages } from "@/lib/mock-data";

export default function RecentMessagesWidget() {
  const [now, setNow] = useState<number | null>(null);

  // Set timestamp in effect to avoid impure render
  useEffect(() => {
    const timer = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(timer);
  }, []);

  const inbox = mockMessages
    .filter((m) => m.receiverId === "student-001")
    .slice(0, 3);

  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 sm:p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-badge-blue">
            <MessageSquare className="h-4 w-4 text-secondary" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">Recent Messages</h3>
        </div>
        <Link href="/messages" className="flex items-center gap-1 text-xs text-primary hover:text-primary-hover transition-colors">
          View all <ChevronRight className="h-3 w-3" />
        </Link>
      </div>
      <div className="space-y-3">
        {inbox.map((msg) => (
          <Link key={msg.messageId} href="/messages"
            className={cn("group flex gap-3 rounded-xl border border-card-border p-3 transition-all hover:border-primary/20 hover:bg-card-hover",
              msg.status === "unread" && "border-primary/10 bg-primary/5")}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={cn("text-sm truncate", msg.status === "unread" ? "font-semibold text-foreground" : "font-medium text-muted")}>{msg.senderName}</p>
                <span className="shrink-0 text-[10px] text-muted-foreground">{now ? formatTimeAgo(msg.timestamp, now) : "..."}</span>
              </div>
              <p className={cn("text-xs truncate", msg.status === "unread" ? "text-foreground" : "text-muted-foreground")}>{msg.subject}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground truncate">{msg.body}</p>
            </div>
            {msg.status === "unread" && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
          </Link>
        ))}
      </div>
    </div>
  );
}
