import { getUserFromCookies } from "@/lib/auth";
import {
  bookLiveLesson,
  getStudentLiveLessons,
} from "@/services/LiveLessonService";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const studentId = (await getUserFromCookies())!.id;

  try {
    const courseIds = await getStudentLiveLessons(studentId);
    return NextResponse.json(courseIds);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  const studentId = (await getUserFromCookies())!.id;

  try {
    const response = await bookLiveLesson({ studentId });
    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
