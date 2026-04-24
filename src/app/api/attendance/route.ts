import { NextRequest, NextResponse } from "next/server";
import { checkInAttendance, getAttendanceRecords } from "@/lib/firestore";

// GET /api/attendance — Get student attendance records
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get("studentId");

    if (!studentId) {
      return NextResponse.json(
        { error: "studentId is required" },
        { status: 400 },
      );
    }

    const records = await getAttendanceRecords(studentId);
    return NextResponse.json({ records });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch attendance" },
      { status: 500 },
    );
  }
}

// POST /api/attendance — Record a check-in
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId, courseCode } = body;

    if (!studentId || !courseId || !courseCode) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const record = await checkInAttendance(studentId, courseId, courseCode);

    return NextResponse.json({
      record,
      message: `Checked in successfully for ${courseCode}`,
      newPercentage: 86,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to record attendance" },
      { status: 500 },
    );
  }
}
