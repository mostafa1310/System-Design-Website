// ============================================================
// Mock Data for Development
// ============================================================
// Realistic data that mirrors Firestore document structure.
// Used when Firebase keys are not configured.
// ============================================================

import type {
  User,
  Course,
  Enrollment,
  Assessment,
  Message,
  AttendanceRecord,
  Notification,
} from "./types";

// ── Current Student ──────────────────────────────────────────
export const mockStudent: User = {
  uid: "student-001",
  role: "student",
  name: "Ahmad Al-Rashidi",
  email: "ahmad.rashidi@sha.edu",
  gpa: 3.72,
  attendancePercentage: 87,
  avatarUrl: "",
  department: "Computer Science",
  studentId: "CS-2024-0147",
  createdAt: "2024-09-01T08:00:00Z",
};

// ── Instructors ──────────────────────────────────────────────
export const mockInstructors: User[] = [
  {
    uid: "instructor-001",
    role: "instructor",
    name: "Dr. Sarah Mitchell",
    email: "s.mitchell@sha.edu",
    gpa: 0,
    attendancePercentage: 0,
    department: "Computer Science",
    createdAt: "2020-01-15T08:00:00Z",
  },
  {
    uid: "instructor-002",
    role: "instructor",
    name: "Prof. Omar Khalil",
    email: "o.khalil@sha.edu",
    gpa: 0,
    attendancePercentage: 0,
    department: "Mathematics",
    createdAt: "2018-08-20T08:00:00Z",
  },
  {
    uid: "instructor-003",
    role: "instructor",
    name: "Dr. Lina Abbas",
    email: "l.abbas@sha.edu",
    gpa: 0,
    attendancePercentage: 0,
    department: "Software Engineering",
    createdAt: "2021-03-01T08:00:00Z",
  },
];

// ── Courses ──────────────────────────────────────────────────
export const mockCourses: Course[] = [
  {
    courseId: "course-001",
    title: "Data Structures & Algorithms",
    code: "CS301",
    credits: 3,
    prerequisites: [],
    instructor: "Dr. Sarah Mitchell",
    instructorId: "instructor-001",
    department: "Computer Science",
    capacity: 40,
    enrolled: 35,
    schedule: "Sun, Tue — 10:00 AM",
    description:
      "Study of fundamental data structures and algorithm design techniques including sorting, searching, graph algorithms, and complexity analysis.",
  },
  {
    courseId: "course-002",
    title: "Database Systems",
    code: "CS302",
    credits: 3,
    prerequisites: ["course-001"],
    instructor: "Dr. Sarah Mitchell",
    instructorId: "instructor-001",
    department: "Computer Science",
    capacity: 35,
    enrolled: 30,
    schedule: "Mon, Wed — 1:00 PM",
    description:
      "Introduction to database management systems, SQL, normalization, transaction processing, and modern NoSQL databases.",
  },
  {
    courseId: "course-003",
    title: "Linear Algebra",
    code: "MATH201",
    credits: 3,
    prerequisites: [],
    instructor: "Prof. Omar Khalil",
    instructorId: "instructor-002",
    department: "Mathematics",
    capacity: 50,
    enrolled: 45,
    schedule: "Sun, Tue, Thu — 8:00 AM",
    description:
      "Vector spaces, linear transformations, matrices, eigenvalues, and applications in computer science.",
  },
  {
    courseId: "course-004",
    title: "Software Engineering",
    code: "SE401",
    credits: 3,
    prerequisites: ["course-001", "course-002"],
    instructor: "Dr. Lina Abbas",
    instructorId: "instructor-003",
    department: "Software Engineering",
    capacity: 30,
    enrolled: 25,
    schedule: "Mon, Wed — 10:00 AM",
    description:
      "Software development methodologies, requirements engineering, design patterns, testing, and project management.",
  },
  {
    courseId: "course-005",
    title: "Computer Networks",
    code: "CS303",
    credits: 3,
    prerequisites: [],
    instructor: "Dr. Sarah Mitchell",
    instructorId: "instructor-001",
    department: "Computer Science",
    capacity: 40,
    enrolled: 38,
    schedule: "Tue, Thu — 3:00 PM",
    description:
      "Network architecture, TCP/IP protocol suite, routing, switching, and network security fundamentals.",
  },
  {
    courseId: "course-006",
    title: "Artificial Intelligence",
    code: "CS501",
    credits: 3,
    prerequisites: ["course-001", "course-003"],
    instructor: "Prof. Omar Khalil",
    instructorId: "instructor-002",
    department: "Computer Science",
    capacity: 30,
    enrolled: 18,
    schedule: "Wed, Fri — 11:00 AM",
    description:
      "Search algorithms, knowledge representation, machine learning basics, neural networks, and AI ethics.",
  },
  {
    courseId: "course-007",
    title: "Operating Systems",
    code: "CS304",
    credits: 3,
    prerequisites: ["course-001"],
    instructor: "Dr. Lina Abbas",
    instructorId: "instructor-003",
    department: "Computer Science",
    capacity: 35,
    enrolled: 32,
    schedule: "Sun, Tue — 1:00 PM",
    description:
      "Process management, memory management, file systems, concurrency, and modern OS architectures.",
  },
  {
    courseId: "course-008",
    title: "Calculus II",
    code: "MATH102",
    credits: 4,
    prerequisites: [],
    instructor: "Prof. Omar Khalil",
    instructorId: "instructor-002",
    department: "Mathematics",
    capacity: 60,
    enrolled: 55,
    schedule: "Mon, Wed, Thu — 9:00 AM",
    description:
      "Techniques of integration, series, parametric equations, polar coordinates, and multivariable calculus introduction.",
  },
];

// ── Enrollments ──────────────────────────────────────────────
export const mockEnrollments: Enrollment[] = [
  {
    enrollmentId: "enroll-001",
    studentId: "student-001",
    courseId: "course-001",
    courseCode: "CS301",
    courseTitle: "Data Structures & Algorithms",
    status: "completed",
    grade: "A",
    gradePoints: 4.0,
    semester: "Fall 2025",
    enrolledAt: "2025-09-01T08:00:00Z",
  },
  {
    enrollmentId: "enroll-002",
    studentId: "student-001",
    courseId: "course-003",
    courseCode: "MATH201",
    courseTitle: "Linear Algebra",
    status: "completed",
    grade: "A-",
    gradePoints: 3.7,
    semester: "Fall 2025",
    enrolledAt: "2025-09-01T08:00:00Z",
  },
  {
    enrollmentId: "enroll-003",
    studentId: "student-001",
    courseId: "course-002",
    courseCode: "CS302",
    courseTitle: "Database Systems",
    status: "enrolled",
    semester: "Spring 2026",
    enrolledAt: "2026-01-15T08:00:00Z",
  },
  {
    enrollmentId: "enroll-004",
    studentId: "student-001",
    courseId: "course-005",
    courseCode: "CS303",
    courseTitle: "Computer Networks",
    status: "enrolled",
    semester: "Spring 2026",
    enrolledAt: "2026-01-15T08:00:00Z",
  },
  {
    enrollmentId: "enroll-005",
    studentId: "student-001",
    courseId: "course-008",
    courseCode: "MATH102",
    courseTitle: "Calculus II",
    status: "enrolled",
    semester: "Spring 2026",
    enrolledAt: "2026-01-15T08:00:00Z",
  },
];

// ── Assessments ──────────────────────────────────────────────
export const mockAssessments: Assessment[] = [
  {
    assessmentId: "assess-001",
    courseId: "course-002",
    courseCode: "CS302",
    courseTitle: "Database Systems",
    title: "Quiz 3: SQL Joins & Subqueries",
    type: "quiz",
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days
    duration: 30,
    totalPoints: 20,
    questions: [],
    status: "upcoming",
  },
  {
    assessmentId: "assess-002",
    courseId: "course-005",
    courseCode: "CS303",
    courseTitle: "Computer Networks",
    title: "Midterm Examination",
    type: "midterm",
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days
    duration: 120,
    totalPoints: 100,
    questions: [],
    status: "upcoming",
  },
  {
    assessmentId: "assess-003",
    courseId: "course-008",
    courseCode: "MATH102",
    courseTitle: "Calculus II",
    title: "Assignment 4: Integration Techniques",
    type: "assignment",
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day
    duration: 0,
    totalPoints: 50,
    questions: [],
    status: "active",
  },
  {
    assessmentId: "assess-004",
    courseId: "course-002",
    courseCode: "CS302",
    courseTitle: "Database Systems",
    title: "Lab 5: NoSQL with Firebase",
    type: "assignment",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    duration: 0,
    totalPoints: 30,
    questions: [],
    status: "upcoming",
  },
];

// ── Messages ─────────────────────────────────────────────────
export const mockMessages: Message[] = [
  {
    messageId: "msg-001",
    senderId: "instructor-001",
    senderName: "Dr. Sarah Mitchell",
    senderRole: "instructor",
    receiverId: "student-001",
    receiverName: "Ahmad Al-Rashidi",
    subject: "Re: Office Hours This Week",
    body: "Hi Ahmad, my office hours this week are Tuesday 2-4 PM and Thursday 3-5 PM. Feel free to drop by to discuss your project proposal.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    status: "unread",
  },
  {
    messageId: "msg-002",
    senderId: "instructor-002",
    senderName: "Prof. Omar Khalil",
    senderRole: "instructor",
    receiverId: "student-001",
    receiverName: "Ahmad Al-Rashidi",
    subject: "Calculus II — Extra Credit Opportunity",
    body: "Dear students, there is an extra credit assignment available. Solve the challenge problems from Chapter 8 and submit by next Friday for up to 10 bonus points.",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: "unread",
  },
  {
    messageId: "msg-003",
    senderId: "student-001",
    senderName: "Ahmad Al-Rashidi",
    senderRole: "student",
    receiverId: "instructor-001",
    receiverName: "Dr. Sarah Mitchell",
    subject: "Office Hours This Week",
    body: "Dear Dr. Mitchell, I would like to discuss my Database Systems project during your office hours this week. Could you let me know your available times?",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
    status: "read",
  },
  {
    messageId: "msg-004",
    senderId: "instructor-003",
    senderName: "Dr. Lina Abbas",
    senderRole: "instructor",
    receiverId: "student-001",
    receiverName: "Ahmad Al-Rashidi",
    subject: "Welcome to Software Engineering (Next Semester)",
    body: "Hi Ahmad, I see you've completed the prerequisites for SE401. I'd recommend enrolling for next semester. It's going to be a great course!",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    status: "read",
  },
  {
    messageId: "msg-005",
    senderId: "instructor-001",
    senderName: "Dr. Sarah Mitchell",
    senderRole: "instructor",
    receiverId: "student-001",
    receiverName: "Ahmad Al-Rashidi",
    subject: "CS303 Lab Submission Received",
    body: "Your Lab 4 submission for Computer Networks has been received. I'll provide feedback within the next 48 hours.",
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
    status: "read",
  },
];

// ── Attendance Records ───────────────────────────────────────
export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    recordId: "att-001",
    studentId: "student-001",
    courseId: "course-002",
    courseCode: "CS302",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    type: "check-in",
  },
  {
    recordId: "att-002",
    studentId: "student-001",
    courseId: "course-005",
    courseCode: "CS303",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    type: "check-in",
  },
  {
    recordId: "att-003",
    studentId: "student-001",
    courseId: "course-008",
    courseCode: "MATH102",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    type: "check-in",
  },
  {
    recordId: "att-004",
    studentId: "student-001",
    courseId: "course-002",
    courseCode: "CS302",
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    type: "check-in",
  },
  {
    recordId: "att-005",
    studentId: "student-001",
    courseId: "course-005",
    courseCode: "CS303",
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    type: "check-in",
  },
];

// ── Notifications ────────────────────────────────────────────
export const mockNotifications: Notification[] = [
  {
    id: "notif-001",
    title: "Assignment Due Tomorrow",
    message: "Calculus II — Assignment 4: Integration Techniques is due in 24 hours.",
    type: "deadline",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 min ago
    read: false,
    link: "/dashboard",
  },
  {
    id: "notif-002",
    title: "New Message from Dr. Mitchell",
    message: "Re: Office Hours This Week",
    type: "message",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
    link: "/messages",
  },
  {
    id: "notif-003",
    title: "Quiz in 2 Days",
    message: "CS302 — Quiz 3: SQL Joins & Subqueries on " + new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    type: "deadline",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    read: false,
    link: "/dashboard",
  },
  {
    id: "notif-004",
    title: "Grade Posted",
    message: "Your grade for CS301 Data Structures has been finalized: A",
    type: "grade",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    link: "/results",
  },
  {
    id: "notif-005",
    title: "Registration Open",
    message: "Summer 2026 course registration is now open. Register before May 15.",
    type: "announcement",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    link: "/registration",
  },
];
