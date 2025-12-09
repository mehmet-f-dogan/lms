import { getUserFromCookies } from "@/lib/auth";
import { getInstructorNotifications } from "@/services/NotificationsService";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const instructorId = (await getUserFromCookies())!.id;

  if (!instructorId) {
    return NextResponse.json(
      { error: "Missing instructorId" },
      { status: 400 }
    );
  }

  try {
    const courseIds = await getInstructorNotifications(instructorId);
    return NextResponse.json(courseIds);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
