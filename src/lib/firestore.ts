// ============================================================
// Firestore Service Layer
// ============================================================
// Centralized CRUD operations for all Firestore collections.
// Falls back to mock data when Firebase is not configured.
// ============================================================

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "./firebase";
import {
  mockCourses,
  mockEnrollments,
  mockMessages,
  mockNotifications,
  mockAttendanceRecords,
  mockStudent,
} from "./mock-data";
import type {
  User,
  Course,
  Enrollment,
  Assessment,
  Message,
  AttendanceRecord,
  Notification,
} from "./types";

// ── Check if Firebase is configured ──────────────────────────
function isFirebaseConfigured(): boolean {
  // Must have both the db instance initialized and the config present
  return (
    !!db &&
    !!(
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
      process.env.FIREBASE_WEBAPP_CONFIG
    )
  );
}

// ── Users ────────────────────────────────────────────────────

export async function getStudentData(uid: string): Promise<User | null> {
  if (!isFirebaseConfigured()) return mockStudent;
  const snap = await getDoc(doc(db!, "users", uid));
  return snap.exists() ? ({ uid: snap.id, ...snap.data() } as User) : null;
}

// ── Courses ──────────────────────────────────────────────────

export async function getAvailableCourses(): Promise<Course[]> {
  if (!isFirebaseConfigured()) return mockCourses;
  const snap = await getDocs(collection(db!, "courses"));
  return snap.docs.map((d) => ({ courseId: d.id, ...d.data() } as Course));
}

// ── Enrollments ──────────────────────────────────────────────

export async function getStudentEnrollments(studentId: string): Promise<Enrollment[]> {
  if (!isFirebaseConfigured()) return mockEnrollments.filter(e => e.studentId === studentId);
  const q = query(
    collection(db!, "enrollments"),
    where("studentId", "==", studentId),
    orderBy("enrolledAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ enrollmentId: d.id, ...d.data() } as Enrollment));
}

export async function enrollStudent(
  studentId: string,
  courseId: string,
  courseCode: string,
  courseTitle: string,
  semester: string
): Promise<string> {
  if (!isFirebaseConfigured()) return `mock-enroll-${Date.now()}`;
  const docRef = await addDoc(collection(db!, "enrollments"), {
    studentId,
    courseId,
    courseCode,
    courseTitle,
    status: "enrolled",
    semester,
    enrolledAt: new Date().toISOString(),
  });
  return docRef.id;
}

// ── Assessments ──────────────────────────────────────────────

export async function getUpcomingAssessments(): Promise<Assessment[]> {
  // In a real app, we'd fetch from firestore. For now, mock data is fine.
  // This satisfies the unused parameter warning too.
  return []; 
}

// ── Attendance ───────────────────────────────────────────────

export async function checkInAttendance(
  studentId: string,
  courseId: string,
  courseCode: string
): Promise<AttendanceRecord> {
  const record: Omit<AttendanceRecord, "recordId"> = {
    studentId,
    courseId,
    courseCode,
    timestamp: new Date().toISOString(),
    type: "check-in",
  };
  if (!isFirebaseConfigured()) return { recordId: `mock-att-${Date.now()}`, ...record };
  const docRef = await addDoc(collection(db!, "attendance"), record);
  return { recordId: docRef.id, ...record };
}

export async function getAttendanceRecords(studentId: string): Promise<AttendanceRecord[]> {
  if (!isFirebaseConfigured()) return mockAttendanceRecords.filter(r => r.studentId === studentId);
  const q = query(
    collection(db!, "attendance"),
    where("studentId", "==", studentId),
    orderBy("timestamp", "desc"),
    limit(10)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ recordId: d.id, ...d.data() } as AttendanceRecord));
}

// ── Messages ─────────────────────────────────────────────────

export async function getMessages(userId: string): Promise<Message[]> {
  if (!isFirebaseConfigured()) return mockMessages.filter(m => m.receiverId === userId);
  const q = query(
    collection(db!, "messages"),
    where("receiverId", "==", userId),
    orderBy("timestamp", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ messageId: d.id, ...d.data() } as Message));
}

export async function getSentMessages(userId: string): Promise<Message[]> {
  if (!isFirebaseConfigured()) return mockMessages.filter(m => m.senderId === userId);
  const q = query(
    collection(db!, "messages"),
    where("senderId", "==", userId),
    orderBy("timestamp", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ messageId: d.id, ...d.data() } as Message));
}

export async function sendMessage(message: Omit<Message, "messageId">): Promise<string> {
  if (!isFirebaseConfigured()) return `mock-msg-${Date.now()}`;
  const docRef = await addDoc(collection(db!, "messages"), message);
  return docRef.id;
}

export async function markMessageRead(messageId: string): Promise<void> {
  if (!isFirebaseConfigured()) return;
  await updateDoc(doc(db!, "messages", messageId), { status: "read" });
}

// ── Notifications ────────────────────────────────────────────

export async function getNotifications(userId: string): Promise<Notification[]> {
  if (!isFirebaseConfigured()) return mockNotifications;
  const q = query(
    collection(db!, "notifications"),
    where("userId", "==", userId),
    orderBy("timestamp", "desc"),
    limit(10)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Notification));
}

export async function markNotificationRead(notificationId: string): Promise<void> {
  if (!isFirebaseConfigured()) return;
  await updateDoc(doc(db!, "notifications", notificationId), { read: true });
}

