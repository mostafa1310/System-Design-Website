"use client";

import { TrendingUp, BookOpen, GraduationCap, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockStudent, mockEnrollments, mockAssessments } from "@/lib/mock-data";

export default function QuickStatsGrid() {
  const completedCredits = mockEnrollments
    .filter((e) => e.status === "completed")
    .length * 3;

  const stats = [
    {
      label: "Current GPA",
      value: mockStudent.gpa.toFixed(2),
      icon: GraduationCap,
      color: "text-primary bg-primary/10",
      trend: "+0.12",
      trendUp: true,
    },
    {
      label: "Credits Earned",
      value: completedCredits.toString(),
      icon: BookOpen,
      color: "text-secondary bg-secondary/10",
      trend: "+6",
      trendUp: true,
    },
    {
      label: "Attendance",
      value: `${mockStudent.attendancePercentage}%`,
      icon: Clock,
      color: "text-success bg-success/10",
      trend: "+2%",
      trendUp: true,
    },
    {
      label: "Deadlines",
      value: mockAssessments.filter((a) => a.status !== "closed").length.toString(),
      icon: TrendingUp,
      color: "text-warning bg-warning/10",
      trend: "This week",
      trendUp: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn(
            "group rounded-2xl border border-card-border bg-card p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 animate-slide-up",
            `stagger-${i + 1}`
          )}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex items-center justify-between">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", stat.color)}>
              <stat.icon className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 min-w-0">
            <p className="text-xs text-muted-foreground truncate">{stat.label}</p>
            <p className="text-lg sm:text-2xl font-bold text-foreground truncate">{stat.value}</p>
            <div className="mt-2 flex items-center gap-1">
              {stat.trendUp ? (
                <TrendingUp className="h-3 w-3 text-success" />
              ) : (
                <Clock className="h-3 w-3 text-muted-foreground" />
              )}
              <span className={cn(
                "text-[10px] font-bold",
                stat.trendUp ? "text-success" : "text-muted-foreground"
              )}>
                {stat.trend}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
