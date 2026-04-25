"use client";

import { useState, useEffect } from "react";
import AppShell from "@/components/layout/app-shell";
import { GraduationCap, TrendingUp, Award, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Enrollment } from "@/lib/types";

const gradeColors: Record<string, string> = {
  "A+": "text-success bg-badge-green",
  "A": "text-success bg-badge-green",
  "A-": "text-success bg-badge-green",
  "B+": "text-primary bg-primary/10",
  "B": "text-primary bg-primary/10",
  "B-": "text-secondary bg-badge-blue",
  "C+": "text-warning bg-badge-yellow",
  "C": "text-warning bg-badge-yellow",
  "D": "text-destructive bg-badge-red",
  "F": "text-destructive bg-badge-red",
};

export default function ResultsPage() {
  const [data, setData] = useState<{
    completedCourses: Enrollment[];
    currentCourses: Enrollment[];
    gpa: number;
    totalCredits: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/results?studentId=student-001");
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <AppShell title="Academic Results">
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </AppShell>
    );
  }

  const completedCourses = data?.completedCourses || [];
  const currentCourses = data?.currentCourses || [];
  const calculatedGpa = data?.gpa || 0;
  const totalCredits = data?.totalCredits || 0;

  return (
    <AppShell title="Academic Results">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* GPA Summary Cards */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          <div className="rounded-2xl border border-card-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{calculatedGpa.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">Cumulative GPA</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-card-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
                <GraduationCap className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalCredits}</p>
                <p className="text-xs text-muted-foreground">Credits Earned</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-card-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10">
                <BookOpen className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{completedCourses.length}</p>
                <p className="text-xs text-muted-foreground">Courses Completed</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-card-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
                <TrendingUp className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{currentCourses.length}</p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </div>
        </div>

        {/* Completed Courses Table */}
        <div className="rounded-2xl border border-card-border bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-card-border">
            <h3 className="text-sm font-semibold text-foreground">Completed Courses</h3>
            <p className="text-xs text-muted-foreground mt-1">Verified final grades for previous semesters</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-card-border bg-background/50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Course Code</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Course Title</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground">Semester</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Credits</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Grade</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-muted-foreground">Points</th>
                </tr>
              </thead>
              <tbody>
                {completedCourses.map((course) => (
                  <tr key={course.enrollmentId} className="border-b border-card-border/50 transition-colors hover:bg-card-hover">
                    <td className="px-6 py-4 text-sm font-medium text-primary">{course.courseCode}</td>
                    <td className="px-6 py-4 text-sm text-foreground">{course.courseTitle}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{course.semester}</td>
                    <td className="px-6 py-4 text-center text-sm text-muted-foreground">3</td>
                    <td className="px-6 py-4 text-center">
                      <span className={cn("rounded-full px-3 py-1 text-xs font-bold", gradeColors[course.grade || ""] || "text-muted-foreground")}>
                        {course.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-muted-foreground">{course.gradePoints?.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Current Courses */}
        <div className="rounded-2xl border border-card-border bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-card-border">
            <h3 className="text-sm font-semibold text-foreground">Current Semester — Spring 2026</h3>
            <p className="text-xs text-muted-foreground mt-1">Grades will appear after the semester ends</p>
          </div>
          <div className="divide-y divide-card-border/50">
            {currentCourses.map((course) => (
              <div key={course.enrollmentId} className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-card-hover">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-badge-blue">
                    <BookOpen className="h-4 w-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{course.courseCode} — {course.courseTitle}</p>
                    <p className="text-xs text-muted-foreground">3 Credits</p>
                  </div>
                </div>
                <span className="rounded-full bg-badge-blue px-3 py-1 text-xs font-semibold text-secondary">In Progress</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
