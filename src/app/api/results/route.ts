import { NextRequest, NextResponse } from "next/server";
import { getStudentEnrollments, getStudentData } from "@/lib/firestore";

// GET /api/results — Get student results and calculate GPA
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get("studentId");

    if (!studentId) {
      return NextResponse.json({ error: "studentId is required" }, { status: 400 });
    }

    const [enrollments, student] = await Promise.all([
      getStudentEnrollments(studentId),
      getStudentData(studentId)
    ]);

    const completedCourses = enrollments.filter((e) => e.status === "completed");
    const currentCourses = enrollments.filter((e) => e.status === "enrolled");

    // Calculate GPA
    const totalCredits = completedCourses.length * 3;
    const totalGradePoints = completedCourses.reduce(
      (sum, e) => sum + (e.gradePoints || 0) * 3,
      0
    );
    const gpa = totalCredits > 0 ? totalGradePoints / totalCredits : 0;

    return NextResponse.json({
      completedCourses,
      currentCourses,
      gpa: parseFloat(gpa.toFixed(2)),
      totalCredits,
      studentName: student?.name || "Student",
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 });
  }
}
