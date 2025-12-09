import { Admin, Course, Instructor, Student, User } from "./types";

const students: Student[] = [
  { id: 0, username: "student", password: "password", role: "student" },
];

const instructors: Instructor[] = [
  { id: 1, username: "instructor1", password: "password", role: "instructor" },
  { id: 2, username: "instructor2", password: "password", role: "instructor" },
  { id: 3, username: "instructor3", password: "password", role: "instructor" },
];

const admins: Admin[] = [
  { id: 4, username: "admin", password: "password", role: "admin" },
];

const courses: Course[] = [
  { id: 0, name: "Course 1", price: 100, instructor: instructors[0] },
  { id: 1, name: "Course 2", price: 200, instructor: instructors[1] },
];

export async function getInstructors(): Promise<Instructor[]> {
  return instructors;
}

export async function getStudent(id: number): Promise<Student> {
  return students.find((s) => s.id == id)!;
}

export async function getCourse(id: number): Promise<Course> {
  return courses.find((c) => c.id == id)!;
}

export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getUserByUsernamePassword(
  username: string,
  password: string
): Promise<User | undefined> {
  const users: User[] = [];
  users.push(
    ...students.filter(
      (u) => u.username === username && u.password === password
    )
  );
  users.push(
    ...instructors.filter(
      (u) => u.username === username && u.password === password
    )
  );
  users.push(
    ...admins.filter((u) => u.username === username && u.password === password)
  );
  if (users.length > 0) {
    return users[0];
  }
  return undefined;
}

export function getUserById(id: number): User | undefined {
  const users: User[] = [];
  users.push(...students.filter((u) => u.id == id));
  users.push(...instructors.filter((u) => u.id == id));
  users.push(...admins.filter((u) => u.id == id));
  if (users.length > 0) {
    return users[0];
  }
  return undefined;
}
