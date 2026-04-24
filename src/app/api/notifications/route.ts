import { NextRequest, NextResponse } from "next/server";
import { getNotifications, markNotificationRead } from "@/lib/firestore";

// GET /api/notifications — Get student notifications
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const notifications = await getNotifications(userId);
    return NextResponse.json({ notifications });
  } catch {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

// PATCH /api/notifications — Mark as read
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { notificationId, markAll } = body;

    if (!notificationId && !markAll) {
      return NextResponse.json({ error: "Provide notificationId or markAll" }, { status: 400 });
    }

    if (notificationId) {
      await markNotificationRead(notificationId);
    }
    // markAll logic would be implemented in firestore.ts if needed

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update notifications" }, { status: 500 });
  }
}
