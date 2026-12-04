import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["student", "instructor", "admin"], default: "student" },
  bio: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const categorySchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: "" },
});

const courseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  tagline: { type: String, default: "" },
  description: { type: String, default: "" },
  categoryId: { type: Number, required: true },
  instructorId: { type: Number, required: true },
  level: { type: String, default: "beginner" },
  durationWeeks: { type: Number, default: 4 },
  coverImage: { type: String, default: "" },
  outcomes: [String],
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  isFree: { type: Boolean, default: false },
  source: { type: String, default: null },
  externalUrl: { type: String, default: null },
  curationBadge: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

const moduleSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  courseId: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  order: { type: Number, default: 1 },
});

const lessonSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  courseId: { type: Number, required: true },
  moduleId: { type: Number, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ["text", "video"], default: "text" },
  content: { type: String, default: "" },
  videoUrl: { type: String, default: "" },
  durationMinutes: { type: Number, default: 10 },
  order: { type: Number, default: 1 },
});

const enrollmentSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true },
  courseId: { type: Number, required: true },
  enrolledAt: { type: Date, default: Date.now },
});

const lessonProgressSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true },
  lessonId: { type: Number, required: true },
  courseId: { type: Number, required: true },
  completed: { type: Boolean, default: false },
  lastAccessedAt: { type: Date, default: Date.now },
});

const assignmentSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  courseId: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  instructions: { type: String, default: "" },
  dueDate: { type: Date },
  maxScore: { type: Number, default: 100 },
  maxAttempts: { type: Number, default: 3 },
  allowLate: { type: Boolean, default: false },
  createdBy: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

const submissionSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  assignmentId: { type: Number, required: true },
  studentId: { type: Number, required: true },
  attemptNumber: { type: Number, default: 1 },
  isLate: { type: Boolean, default: false },
  content: { type: String, default: "" },
  status: { type: String, enum: ["pending", "reviewed"], default: "pending" },
  submittedAt: { type: Date, default: Date.now },
});

const feedbackSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  submissionId: { type: Number, required: true },
  instructorId: { type: Number, required: true },
  score: { type: Number, required: true },
  comments: { type: String, default: "" },
  suggestions: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

const activityLogSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true },
  action: { type: String, required: true },
  details: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
});

const counterSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  seq: { type: Number, default: 0 },
});

const emailVerificationSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true, index: true },
  otp: { type: String, required: true },
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, default: "student" },
  bio: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now, expires: 600 },
});

export const User = mongoose.models.User || mongoose.model("User", userSchema);
export const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);
export const Course = mongoose.models.Course || mongoose.model("Course", courseSchema);
export const Module = mongoose.models.Module || mongoose.model("Module", moduleSchema);
export const Lesson = mongoose.models.Lesson || mongoose.model("Lesson", lessonSchema);
export const Enrollment = mongoose.models.Enrollment || mongoose.model("Enrollment", enrollmentSchema);
export const LessonProgress = mongoose.models.LessonProgress || mongoose.model("LessonProgress", lessonProgressSchema);
export const Assignment = mongoose.models.Assignment || mongoose.model("Assignment", assignmentSchema);
export const Submission = mongoose.models.Submission || mongoose.model("Submission", submissionSchema);
export const Feedback = mongoose.models.Feedback || mongoose.model("Feedback", feedbackSchema);
export const ActivityLog = mongoose.models.ActivityLog || mongoose.model("ActivityLog", activityLogSchema);
export const Counter = mongoose.models.Counter || mongoose.model("Counter", counterSchema);
export const EmailVerification = mongoose.models.EmailVerification || mongoose.model("EmailVerification", emailVerificationSchema);
