import { NextRequest, NextResponse } from "next/server";
import { getAvailableCourses, enrollStudent, getStudentEnrollments } from "@/lib/firestore";

// GET /api/courses — Get all available courses
export async function GET() {
  try {
    const courses = await getAvailableCourses();
    return NextResponse.json({ courses });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

// POST /api/courses — Enroll in a course (with prerequisite validation)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId } = body;

    if (!studentId || !courseId) {
      return NextResponse.json(
        { error: "Missing required fields: studentId, courseId" },
        { status: 400 }
      );
    }

    const [courses, enrollments] = await Promise.all([
      getAvailableCourses(),
      getStudentEnrollments(studentId)
    ]);

    // Find the course
    const course = courses.find((c) => c.courseId === courseId);
    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    // Check if already enrolled
    const alreadyEnrolled = enrollments.some(
      (e) => e.courseId === courseId
    );
    if (alreadyEnrolled) {
      return NextResponse.json(
        { error: "Already enrolled in this course" },
        { status: 409 }
      );
    }

    // Validate prerequisites
    const completedCourseIds = enrollments
      .filter((e) => e.status === "completed")
      .map((e) => e.courseId);

    const unmetPrereqs = course.prerequisites.filter(
      (p) => !completedCourseIds.includes(p)
    );
    if (unmetPrereqs.length > 0) {
      const prereqNames = unmetPrereqs.map((p) => {
        const c = courses.find((course) => course.courseId === p);
        return c ? c.code : p;
      });
      return NextResponse.json(
        {
          error: `Prerequisites not met: ${prereqNames.join(", ")}`,
          unmetPrereqs: prereqNames,
        },
        { status: 422 }
      );
    }

    // Check capacity
    if (course.enrolled >= course.capacity) {
      return NextResponse.json(
        { error: "Course is full" },
        { status: 409 }
      );
    }

    // Create enrollment via service layer
    const enrollmentId = await enrollStudent(
      studentId,
      course.courseId,
      course.code,
      course.title,
      "Spring 2026"
    );

    return NextResponse.json({
      enrollmentId,
      message: `Successfully enrolled in ${course.code} — ${course.title}`,
    });
  } catch (err) {
    console.error("Enrollment error:", err);
    return NextResponse.json(
      { error: "Failed to process enrollment" },
      { status: 500 }
    );
  }
}

