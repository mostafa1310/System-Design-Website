"use client";

import { useState, useEffect } from "react";
import {
  ClipboardList,
  Clock,
  BookOpen,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockAssessments } from "@/lib/mock-data";
import type { Assessment } from "@/lib/types";

const typeColors: Record<Assessment["type"], { bg: string; text: string; label: string }> = {
  quiz: { bg: "bg-badge-blue", text: "text-secondary", label: "Quiz" },
  midterm: { bg: "bg-badge-yellow", text: "text-warning", label: "Midterm" },
  final: { bg: "bg-badge-red", text: "text-destructive", label: "Final" },
  assignment: { bg: "bg-badge-green", text: "text-success", label: "Assignment" },
};

function useCountdown(deadline: string) {
  const [timeLeft, setTimeLeft] = useState("");
  const [urgent, setUrgent] = useState(false);

  useEffect(() => {
    function update() {
      const now = Date.now();
      const end = new Date(deadline).getTime();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft("Overdue");
        setUrgent(true);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`);
        setUrgent(days <= 1);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`);
        setUrgent(true);
      } else {
        setTimeLeft(`${minutes}m`);
        setUrgent(true);
      }
    }

    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [deadline]);

  return { timeLeft, urgent };
}

function AssessmentCard({ assessment }: { assessment: Assessment }) {
  const { timeLeft, urgent } = useCountdown(assessment.deadline);
  const type = typeColors[assessment.type];

  return (
    <div
      className={cn(
        "group flex items-start gap-4 rounded-xl border border-card-border bg-background/50 p-4 transition-all duration-200 hover:border-primary/20 hover:bg-card-hover",
        urgent && "border-warning/20"
      )}
    >
      {/* Type Badge */}
      <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", type.bg)}>
        <ClipboardList className={cn("h-5 w-5", type.text)} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-medium text-foreground truncate">
              {assessment.title}
            </h4>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {assessment.courseCode} — {assessment.courseTitle}
            </p>
          </div>
          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold", type.bg, type.text)}>
            {type.label}
          </span>
        </div>

        {/* Meta */}
        <div className="mt-3 flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Timer
              className={cn(
                "h-3.5 w-3.5",
                urgent ? "text-warning" : "text-muted-foreground"
              )}
            />
            <span
              className={cn(
                "text-xs font-medium",
                urgent ? "text-warning" : "text-muted-foreground"
              )}
            >
              {timeLeft}
            </span>
          </div>
          {assessment.duration > 0 && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs">{assessment.duration} min</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" />
            <span className="text-xs">{assessment.totalPoints} pts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AssessmentsWidget() {
  const activeAssessments = mockAssessments
    .filter((a) => a.status === "upcoming" || a.status === "active")
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());

  return (
    <div className="rounded-2xl border border-card-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-badge-blue">
            <ClipboardList className="h-4 w-4 text-secondary" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">
            Upcoming Assessments
          </h3>
        </div>
        <span className="rounded-full bg-secondary/10 px-2.5 py-1 text-[10px] font-semibold text-secondary">
          {activeAssessments.length} active
        </span>
      </div>

      {/* Assessment List */}
      <div className="space-y-3">
        {activeAssessments.map((assessment) => (
          <AssessmentCard key={assessment.assessmentId} assessment={assessment} />
        ))}
      </div>

      {activeAssessments.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
          <ClipboardList className="mb-2 h-8 w-8 opacity-30" />
          <p className="text-sm">No upcoming assessments</p>
        </div>
      )}
    </div>
  );
}
