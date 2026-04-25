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
    <div className="relative overflow-hidden rounded-3xl gradient-primary p-4 sm:p-6 md:p-8 shadow-xl shadow-primary/20 animate-fade-in">
      {/* Decorative elements */}
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/5" />
      <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/5" />
      <div className="absolute left-1/2 top-0 h-32 w-32 rounded-full bg-white/5" />

      <div className="relative z-10 flex flex-col gap-6">
        {/* Top: Greeting */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-white/80 text-[10px] md:text-xs font-medium uppercase tracking-wider">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>{dateStr}</span>
          </div>
          <h1 className="text-xl md:text-3xl font-extrabold text-white leading-tight">
            {greeting},<br className="md:hidden" /> {mockStudent.name.split(" ")[0]}!
          </h1>
          <p className="max-w-[280px] md:max-w-md text-xs md:text-sm text-white/70 leading-relaxed">
            You have <span className="text-white font-semibold">{upcomingAssessments}</span> upcoming tasks and <span className="text-white font-semibold">{activeEnrollments}</span> active courses.
          </p>
        </div>

        {/* Bottom: Stats Grid — Responsive and fits without scrolling */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-4 md:items-center">
          <div className="flex flex-col items-center justify-center rounded-xl bg-white/10 backdrop-blur-md px-2 py-2 border border-white/10 shadow-sm transition-transform hover:scale-[1.02] min-w-0">
            <p className="text-base md:text-2xl font-black text-white truncate w-full text-center">{mockStudent.gpa}</p>
            <p className="text-[8px] text-white/60 font-bold uppercase tracking-tighter truncate w-full text-center">GPA</p>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl bg-white/10 backdrop-blur-md px-2 py-2 border border-white/10 shadow-sm transition-transform hover:scale-[1.02] min-w-0">
            <p className="text-base md:text-2xl font-bold text-white truncate w-full text-center">{mockStudent.attendancePercentage}%</p>
            <p className="text-[8px] text-white/60 font-bold uppercase tracking-tighter truncate w-full text-center">Attendance</p>
          </div>
          <div className="col-span-2 sm:col-auto flex flex-col items-center justify-center rounded-xl bg-white/10 backdrop-blur-md px-2 py-2 border border-white/10 shadow-sm transition-transform hover:scale-[1.02] min-w-0">
            <p className="text-base md:text-2xl font-bold text-white truncate w-full text-center">{activeEnrollments}</p>
            <p className="text-[8px] text-white/60 font-bold uppercase tracking-tighter truncate w-full text-center">Active Courses</p>
          </div>
        </div>
      </div>
    </div>
  );
}
