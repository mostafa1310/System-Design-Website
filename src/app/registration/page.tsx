"use client";

import { useState, useEffect, useMemo } from "react";
import AppShell from "@/components/layout/app-shell";
import { BookOpen, Users, Clock, CheckCircle2, AlertTriangle, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Course, Enrollment } from "@/lib/types";

export default function RegistrationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [enrolling, setEnrolling] = useState<string | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"available" | "enrolled">("available");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/courses");
        const isJson = res.headers.get("content-type")?.includes("application/json");
        if (res.ok && isJson) {
          const data = await res.json();
          setCourses(data.courses || []);
        }
        
        const resultsRes = await fetch("/api/results?studentId=student-001");
        const isResultsJson = resultsRes.headers.get("content-type")?.includes("application/json");
        if (resultsRes.ok && isResultsJson) {
          const resultsData = await resultsRes.json();
          const allEnrollments = [...(resultsData.completedCourses || []), ...(resultsData.currentCourses || [])];
          setEnrollments(allEnrollments);
        }
      } catch (err) {
        console.error("Failed to fetch registration data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const enrolledCourseIds = useMemo(() => enrollments.map((e) => e.courseId), [enrollments]);
  const completedCourseIds = useMemo(() => 
    enrollments.filter((e) => e.status === "completed").map((e) => e.courseId), 
    [enrollments]
  );

  const availableCourses = useMemo(() => 
    courses.filter(
      (c) => !enrolledCourseIds.includes(c.courseId) &&
        (c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         c.code.toLowerCase().includes(searchQuery.toLowerCase()))
    ),
    [courses, enrolledCourseIds, searchQuery]
  );

  const myEnrollments = enrollments.filter((e) => e.status === "enrolled" || e.status === "completed");

  function checkPrereqs(prereqs: string[]): boolean {
    return prereqs.every((p) => completedCourseIds.includes(p));
  }

  function getPrereqNames(prereqs: string[]): string[] {
    return prereqs.map((p) => {
      const c = courses.find((course) => course.courseId === p);
      return c ? c.code : p;
    });
  }

  async function handleEnroll(courseId: string) {
    const course = courses.find((c) => c.courseId === courseId);
    if (!course || !checkPrereqs(course.prerequisites)) return;

    setEnrolling(courseId);
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: "student-001", courseId }),
      });

      if (res.ok) {
        // Refresh enrollments
        const resultsRes = await fetch("/api/results?studentId=student-001");
        const resultsData = await resultsRes.json();
        setEnrollments([...resultsData.completedCourses, ...resultsData.currentCourses]);
      }
    } catch (err) {
      console.error("Enrollment failed", err);
    } finally {
      setEnrolling(null);
    }
  }

  return (
    <AppShell title="Course Registration">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Tabs */}
        <div className="flex items-center gap-4 border-b border-card-border pb-4">
          <button onClick={() => setActiveTab("available")}
            className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === "available" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground")}>
            <BookOpen className="h-4 w-4" /> Available Courses
          </button>
          <button onClick={() => setActiveTab("enrolled")}
            className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === "enrolled" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground")}>
            <CheckCircle2 className="h-4 w-4" /> My Enrollments
            <span className="ml-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">{myEnrollments.length}</span>
          </button>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : activeTab === "available" ? (
          <>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Search courses by name or code..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 w-full rounded-xl border border-input-border bg-input pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors" />
            </div>

            {/* Course Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {availableCourses.map((course) => {
                const prereqsMet = checkPrereqs(course.prerequisites);
                const isFull = course.enrolled >= course.capacity;
                return (
                  <div key={course.courseId}
                    className="rounded-2xl border border-card-border bg-card p-5 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-semibold text-primary">{course.code}</span>
                        <h3 className="mt-1 text-sm font-semibold text-foreground">{course.title}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">{course.instructor}</p>
                      </div>
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">{course.credits} CR</span>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground line-clamp-2">{course.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{course.enrolled}/{course.capacity}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{course.schedule}</span>
                    </div>
                    {course.prerequisites.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        {prereqsMet ? <CheckCircle2 className="h-3.5 w-3.5 text-success" /> : <AlertTriangle className="h-3.5 w-3.5 text-warning" />}
                        <span className={cn("text-[11px]", prereqsMet ? "text-success" : "text-warning")}>
                          Prerequisites: {getPrereqNames(course.prerequisites).join(", ")} {prereqsMet ? "✓" : "(not met)"}
                        </span>
                      </div>
                    )}
                    <button onClick={() => handleEnroll(course.courseId)}
                      disabled={!prereqsMet || isFull || enrolling === course.courseId}
                      className={cn("mt-4 w-full rounded-xl py-2.5 text-sm font-semibold transition-all",
                        !prereqsMet || isFull ? "bg-card-border text-muted-foreground cursor-not-allowed"
                        : enrolling === course.courseId ? "bg-primary/20 text-primary cursor-wait"
                        : "bg-primary text-primary-foreground hover:bg-primary-hover active:scale-[0.98]")}>
                      {enrolling === course.courseId ? "Enrolling..." : isFull ? "Class Full" : !prereqsMet ? "Prerequisites Required" : "Enroll Now"}
                    </button>
                  </div>
                );
              })}
            </div>
            {availableCourses.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Search className="mb-4 h-12 w-12 opacity-20" />
                <p>No courses found matching your criteria</p>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-3">
            {myEnrollments.map((e) => (
              <div key={e.enrollmentId} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-card-border bg-card p-5">
                <div className="flex items-center gap-4">
                  <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    e.status === "completed" ? "bg-badge-green" : "bg-badge-blue")}>
                    <BookOpen className={cn("h-5 w-5", e.status === "completed" ? "text-success" : "text-secondary")} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{e.courseCode} — {e.courseTitle}</p>
                    <p className="text-xs text-muted-foreground">{e.semester}</p>
                  </div>
                </div>
                <span className={cn("self-start sm:self-auto rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap",
                  e.status === "completed" ? "bg-badge-green text-success" : "bg-badge-blue text-secondary")}>
                  {e.status === "completed" ? `Completed — ${e.grade}` : "Enrolled"}
                </span>
              </div>
            ))}
            {myEnrollments.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <BookOpen className="mb-4 h-12 w-12 opacity-20" />
                <p>You haven&apos;t enrolled in any courses yet</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
