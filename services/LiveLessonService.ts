import { getInstructors, getStudent } from "@/lib/db";
import {
  LiveLesson,
  LiveLessonRequest,
  LiveLessonResponse,
} from "../lib/types";
import { submitNotification } from "./NotificationsService";

const liveLessons: LiveLesson[] = [];
let lastLessonId = -1;
let instructorOrder = -1;

async function getMostAvailableInstructor() {
  let instructors = await getInstructors();
  instructorOrder++;
  return instructors[instructorOrder % instructors.length];
}

export async function bookLiveLesson(
  request: LiveLessonRequest
): Promise<LiveLessonResponse> {
  const instructor = await getMostAvailableInstructor();
  const student = await getStudent(request.studentId);
  const date = new Date();
  lastLessonId++;
  const lesson: LiveLesson = {
    id: lastLessonId,
    date: date,
    instuctor: instructor,
    student: student,
  };
  liveLessons.push(lesson);
  submitNotification(
    instructor.id,
    `${student.username} has booked a live lesson from you!`
  );
  return {
    date: date.toISOString(),
    username: instructor.username,
  };
}

export async function getStudentLiveLessons(studentId: number) {
  return liveLessons
    .filter((l) => l.student.id == studentId)
    .map((l) => {
      return { date: l.date.toISOString(), username: l.instuctor.username };
    });
}
