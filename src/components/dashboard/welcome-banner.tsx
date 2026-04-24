"use client";

import { useState, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { mockStudent, mockEnrollments, mockAssessments } from "@/lib/mock-data";

export default function WelcomeBanner() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), 0);
    return () => clearTimeout(timer);
  }, []);

  const greeting = !now ? "..." :
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
      ? "Good afternoon"
      : "Good evening";

  const dateStr = !now ? "..." : now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const activeEnrollments = mockEnrollments.filter(
    (e) => e.status === "enrolled"
  ).length;
  const upcomingAssessments = mockAssessments.filter(
    (a) => a.status === "upcoming" || a.status === "active"
  ).length;

  return (
    <div className="relative overflow-hidden rounded-2xl gradient-primary p-6 md:p-8">
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5" />
      <div className="absolute left-1/2 top-0 h-32 w-32 rounded-full bg-white/5" />

      <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Left: Greeting */}
        <div>
          <div className="flex items-center gap-2 text-white/70 text-sm mb-1">
            <CalendarDays className="h-4 w-4" />
            <span>{dateStr}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            {greeting}, {mockStudent.name.split(" ")[0]}!
          </h1>
          <p className="mt-1 text-sm text-white/70">
            You have {upcomingAssessments} upcoming assessment{upcomingAssessments !== 1 && "s"} and {activeEnrollments} active course{activeEnrollments !== 1 && "s"} this semester.
          </p>
        </div>

        {/* Right: Quick stats */}
        <div className="flex gap-4">
          <div className="rounded-xl bg-white/10 backdrop-blur-sm px-5 py-3 text-center">
            <p className="text-2xl font-bold text-white">{mockStudent.gpa}</p>
            <p className="text-[11px] text-white/60 font-medium">GPA</p>
          </div>
          <div className="rounded-xl bg-white/10 backdrop-blur-sm px-5 py-3 text-center">
            <p className="text-2xl font-bold text-white">{mockStudent.attendancePercentage}%</p>
            <p className="text-[11px] text-white/60 font-medium">Attendance</p>
          </div>
          <div className="rounded-xl bg-white/10 backdrop-blur-sm px-5 py-3 text-center">
            <p className="text-2xl font-bold text-white">{activeEnrollments}</p>
            <p className="text-[11px] text-white/60 font-medium">Courses</p>
          </div>
        </div>
      </div>
    </div>
  );
}
