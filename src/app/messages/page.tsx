"use client";

import { useState, useEffect, useCallback } from "react";
import AppShell from "@/components/layout/app-shell";
import { Send, User, Inbox, ArrowLeft } from "lucide-react";
import { cn, formatTimeAgo } from "@/lib/utils";
import { mockInstructors, mockStudent } from "@/lib/mock-data";
import type { Message } from "@/lib/types";

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selected, setSelected] = useState<Message | null>(null);
  const [composing, setComposing] = useState(false);
  const [newMsg, setNewMsg] = useState({ receiverId: "", subject: "", body: "" });
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState<number | null>(null);
  const [tab, setTab] = useState<"inbox" | "sent">("inbox");

  useEffect(() => {
    const timer = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(timer);
  }, []);

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/messages?userId=student-001&type=${tab}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    const timer = setTimeout(() => fetchMessages(), 0);
    return () => clearTimeout(timer);
  }, [fetchMessages]);

  function handleSelect(msg: Message) {
    setSelected(msg);
    setComposing(false);
    if (msg.status === "unread" && msg.receiverId === "student-001") {
      setMessages((prev) => 
        prev.map((m) => m.messageId === msg.messageId ? { ...m, status: "read" as const } : m)
      );
      // Mark read in background
      fetch("/api/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId: msg.messageId }),
      }).catch(() => {});
    }
  }

  async function handleSend() {
    if (!newMsg.receiverId || !newMsg.subject || !newMsg.body) return;
    setSending(true);
    try {
      const instructor = mockInstructors.find((i) => i.uid === newMsg.receiverId);
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: "student-001",
          senderName: mockStudent.name,
          senderRole: "student",
          receiverId: newMsg.receiverId,
          receiverName: instructor?.name || "Instructor",
          subject: newMsg.subject,
          body: newMsg.body,
        }),
      });

      if (res.ok) {
        setNewMsg({ receiverId: "", subject: "", body: "" });
        setComposing(false);
        fetchMessages();
      }
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  }

  return (
    <AppShell title="Messages">
      <div className="mx-auto max-w-7xl h-full">
        <div className="flex h-[calc(100vh-12rem)] min-h-[500px] md:h-[calc(100vh-10rem)] rounded-2xl border border-card-border bg-card overflow-hidden">
          {/* Left Panel — Message List */}
          <div className={cn("w-full border-r border-card-border md:w-80 lg:w-96 flex flex-col", selected && "hidden md:flex")}>
            {/* Tabs + Compose */}
            <div className="flex items-center justify-between border-b border-card-border px-4 py-3">
              <div className="flex gap-2">
                <button onClick={() => setTab("inbox")} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-all", tab === "inbox" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground")}>Inbox</button>
                <button onClick={() => setTab("sent")} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-all", tab === "sent" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground")}>Sent</button>
              </div>
              <button onClick={() => { setComposing(true); setSelected(null); }}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover transition-colors">
                <Send className="h-3 w-3" /> Compose
              </button>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                </div>
              ) : messages.map((msg) => (
                <button key={msg.messageId} onClick={() => handleSelect(msg)}
                  className={cn("flex w-full gap-3 border-b border-card-border px-4 py-3 text-left transition-colors hover:bg-card-hover",
                    selected?.messageId === msg.messageId && "bg-primary/5",
                    msg.status === "unread" && msg.receiverId === "student-001" && "bg-primary/5")}>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary mt-0.5">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <p className={cn("text-sm truncate", msg.status === "unread" && msg.receiverId === "student-001" ? "font-semibold text-foreground" : "text-muted")}>{tab === "inbox" ? msg.senderName : msg.receiverName}</p>
                      <span className="shrink-0 text-[10px] text-muted-foreground">{now ? formatTimeAgo(msg.timestamp, now) : "..."}</span>
                    </div>
                    <p className="text-xs text-foreground truncate">{msg.subject}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{msg.body}</p>
                  </div>
                </button>
              ))}
              {!loading && messages.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                  <Inbox className="h-10 w-10 opacity-20 mb-2" />
                  <p className="text-sm">No messages yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel — Detail or Compose */}
          <div className={cn("flex-1 flex flex-col", !selected && !composing && "hidden md:flex")}>
            {composing ? (
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 border-b border-card-border px-6 py-4">
                  <button onClick={() => setComposing(false)} className="text-muted-foreground hover:text-foreground md:hidden"><ArrowLeft className="h-5 w-5" /></button>
                  <h3 className="text-sm font-semibold text-foreground">New Message</h3>
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">To</label>
                    <select value={newMsg.receiverId} onChange={(e) => setNewMsg((p) => ({ ...p, receiverId: e.target.value }))}
                      className="mt-1 w-full rounded-lg border border-input-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                      <option value="">Select an instructor...</option>
                      {mockInstructors.map((i) => <option key={i.uid} value={i.uid}>{i.name} — {i.department}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">Subject</label>
                    <input value={newMsg.subject} onChange={(e) => setNewMsg((p) => ({ ...p, subject: e.target.value }))}
                      className="mt-1 w-full rounded-lg border border-input-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Enter subject..." />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-medium text-muted-foreground">Message</label>
                    <textarea value={newMsg.body} onChange={(e) => setNewMsg((p) => ({ ...p, body: e.target.value }))}
                      rows={8} className="mt-1 w-full rounded-lg border border-input-border bg-input px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" placeholder="Write your message..." />
                  </div>
                </div>
                <div className="border-t border-card-border px-6 py-4">
                  <button onClick={handleSend} disabled={sending || !newMsg.receiverId || !newMsg.subject || !newMsg.body}
                    className="flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                    <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </div>
            ) : selected ? (
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 border-b border-card-border px-6 py-4">
                  <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground md:hidden"><ArrowLeft className="h-5 w-5" /></button>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-foreground">{selected.subject}</h3>
                    <p className="text-xs text-muted-foreground">{selected.senderName} — {new Date(selected.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <div className="flex gap-3 mb-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-secondary"><User className="h-5 w-5" /></div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{selected.senderName}</p>
                      <p className="text-[11px] text-muted-foreground">{selected.senderRole === "instructor" ? "Instructor" : "Student"}</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-background/50 p-4 text-sm text-foreground leading-relaxed whitespace-pre-wrap">{selected.body}</div>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Inbox className="mx-auto h-12 w-12 opacity-20 mb-3" />
                  <p className="text-sm">Select a message to read</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
