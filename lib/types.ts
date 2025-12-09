export type User =
  | { id: number; username: string; password: string; role: "student" }
  | { id: number; username: string; password: string; role: "instructor" }
  | { id: number; username: string; password: string; role: "admin" };

export type Student = Extract<User, { role: "student" }>;
export type Instructor = Extract<User, { role: "instructor" }>;
export type Admin = Extract<User, { role: "admin" }>;

export type UserPublicProfile = {
  id: number;
  username: string;
};

export type Course = {
  id: number;
  name: string;
  price: number;
  instructor: Instructor;
};

export type CoursePurchaseOrderRequest = {
  studentId: number;
  courseId: number;
};

export type CoursePurchaseOrderResponse = {
  orderId: number;
};

export type CoursePurchaseOrder = {
  id: number;
  student: Student;
  course: Course;
};

export type CoursePurchase = {
  id: number;
  order: CoursePurchaseOrder;
};

export type PaymentRequest = {
  purchaseOrderId: number;
  studentId: number;
};

export type PaymentResponse = {
  ok: boolean;
  msg?: string;
};

export type LiveLesson = {
  id: number;
  student: Student;
  instuctor: Instructor;
  date: Date;
};

export type LiveLessonInfo = {
  username: string;
  date: string;
};

export type LiveLessonRequest = {
  studentId: number;
};

export type LiveLessonResponse = {
  username: string;
  date: string;
};

export type Notification = {
  id: number;
  targetId: number;
  text: string;
};
