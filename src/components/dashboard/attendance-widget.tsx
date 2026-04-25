"use client";

import { useState, useCallback, useEffect } from "react";
import { MapPin, CheckCircle2 } from "lucide-react";
import { cn, formatRelativeDay } from "@/lib/utils";
import { mockStudent, mockAttendanceRecords } from "@/lib/mock-data";

export default function AttendanceWidget() {
  const [percentage, setPercentage] = useState(
    mockStudent.attendancePercentage,
  );
  const [records, setRecords] = useState(mockAttendanceRecords);
  const [isChecking, setIsChecking] = useState(false);
  const [justCheckedIn, setJustCheckedIn] = useState(false);

  const statusColor =
    percentage >= 75
      ? "text-success"
      : percentage >= 60
        ? "text-warning"
        : "text-destructive";

  const statusBg =
    percentage >= 75
      ? "bg-badge-green"
      : percentage >= 60
        ? "bg-badge-yellow"
        : "bg-badge-red";

  const statusLabel =
    percentage >= 75
      ? "Good Standing"
      : percentage >= 60
        ? "Needs Improvement"
        : "At Risk";

  // SVG circle calculations
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const handleCheckIn = useCallback(async () => {
    if (isChecking || justCheckedIn) return;
    setIsChecking(true);

    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: mockStudent.uid,
          courseId: "course-002",
          courseCode: "CS302",
        }),
      });

      const contentType = res.headers.get("content-type");
      if (res.ok && contentType && contentType.includes("application/json")) {
        const data = await res.json();
        setRecords((prev) => [data.record, ...prev]);
        setPercentage(data.newPercentage);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch {
      // Fallback: local update if API fails
      const newRecord = {
        recordId: `att-${Date.now()}`,
        studentId: mockStudent.uid,
        courseId: "course-002",
        courseCode: "CS302",
        timestamp: new Date().toISOString(),
        type: "check-in" as const,
      };
      setRecords((prev) => [newRecord, ...prev]);
      setPercentage((prev) => Math.min(100, prev + 1));
    }

    setIsChecking(false);
    setJustCheckedIn(true);
    setTimeout(() => setJustCheckedIn(false), 5000);
  }, [isChecking, justCheckedIn]);

  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 sm:p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-badge-green">
            <MapPin className="h-4 w-4 text-success" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">Attendance</h3>
        </div>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-[10px] font-semibold",
            statusBg,
            statusColor,
          )}
        >
          {statusLabel}
        </span>
      </div>

      {/* Circular Progress */}
      <div className="flex flex-col items-center py-1 sm:py-2">
        <div className="relative h-24 w-24 sm:h-32 sm:w-32">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-card-border"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={cn(
                statusColor,
                "transition-all duration-1000 ease-out",
              )}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={cn("text-3xl font-bold", statusColor)}>
              {percentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Check-In Button — wired to API */}
      <button
        onClick={handleCheckIn}
        disabled={isChecking || justCheckedIn}
        className={cn(
          "mb-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-300",
          justCheckedIn
            ? "bg-success/20 text-success cursor-default"
            : isChecking
              ? "bg-primary/10 text-primary cursor-wait"
              : "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]",
        )}
        id="attendance-check-in"
      >
        {justCheckedIn ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Checked In Successfully!
          </>
        ) : isChecking ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            Checking in...
          </>
        ) : (
          <>
            <MapPin className="h-4 w-4" />
            Check In Now
          </>
        )}
      </button>

      {/* Recent History */}
      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Recent Check-ins
        </p>
        <div className="space-y-2">
          {records.slice(0, 4).map((record) => (
            <div
              key={record.recordId}
              className="flex items-center justify-between rounded-lg bg-background/50 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                <span className="text-xs font-medium text-foreground">
                  {record.courseCode}
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground">
                {now ? formatRelativeDay(record.timestamp, now) : "..."}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

