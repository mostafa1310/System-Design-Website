import { NextRequest, NextResponse } from "next/server";
import { getMessages, getSentMessages, sendMessage, markMessageRead } from "@/lib/firestore";

// GET /api/messages — Get inbox or sent messages
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const type = searchParams.get("type") || "inbox";

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const messages = type === "sent" 
      ? await getSentMessages(userId)
      : await getMessages(userId);

    return NextResponse.json({ messages });
  } catch {
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

// POST /api/messages — Send a new message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { senderId, senderName, senderRole, receiverId, receiverName, subject, body: messageBody } = body;

    if (!senderId || !receiverId || !subject || !messageBody) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const message = {
      senderId,
      senderName,
      senderRole,
      receiverId,
      receiverName,
      subject,
      body: messageBody,
      timestamp: new Date().toISOString(),
      status: "unread" as const,
    };

    const messageId = await sendMessage(message);

    return NextResponse.json({ 
      messageId, 
      message: "Message sent successfully" 
    });
  } catch {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}

// PATCH /api/messages — Mark message as read
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { messageId } = body;

    if (!messageId) {
      return NextResponse.json({ error: "messageId is required" }, { status: 400 });
    }

    await markMessageRead(messageId);

    return NextResponse.json({ message: "Message marked as read" });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}
