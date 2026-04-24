// ============================================================
// SHA Improvement System — Core Data Models
// Maps directly to Firestore collections
// ============================================================

export type UserRole = "student" | "instructor";

export interface User {
  uid: string;
  role: UserRole;
  name: string;
  email: string;
  gpa: number;
  attendancePercentage: number;
  avatarUrl?: string;
  department?: string;
  studentId?: string;
  createdAt: string;
}

export interface Course {
  courseId: string;
  title: string;
  code: string;
  credits: number;
  prerequisites: string[]; // Array of courseIds
  instructor: string;
  instructorId: string;
  department: string;
  capacity: number;
  enrolled: number;
  schedule: string;
  description: string;
}

export type EnrollmentStatus =
  | "enrolled"
  | "pending"
  | "waitlisted"
  | "dropped"
  | "completed";

export interface Enrollment {
  enrollmentId: string;
  studentId: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  status: EnrollmentStatus;
  grade?: string;
  gradePoints?: number;
  semester: string;
  enrolledAt: string;
}

export interface AssessmentQuestion {
  questionId: string;
  text: string;
  type: "mcq" | "short-answer" | "essay";
  options?: string[];
  points: number;
}

export type AssessmentType = "quiz" | "midterm" | "final" | "assignment";

export interface Assessment {
  assessmentId: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  type: AssessmentType;
  deadline: string;
  duration: number; // minutes
  totalPoints: number;
  questions: AssessmentQuestion[];
  status: "upcoming" | "active" | "closed";
}

export type MessageStatus = "unread" | "read" | "archived";

export interface Message {
  messageId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string;
  receiverName: string;
  subject: string;
  body: string;
  timestamp: string;
  status: MessageStatus;
}

export interface AttendanceRecord {
  recordId: string;
  studentId: string;
  courseId: string;
  courseCode: string;
  timestamp: string;
  type: "check-in" | "check-out";
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "deadline" | "grade" | "announcement" | "message";
  timestamp: string;
  read: boolean;
  link?: string;
}
