export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import {
  completePayment,
  getStudentPurchasedCourseIds,
} from "@/services/PaymentService";
import { getUserFromCookies } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { orderId } = await req.json();
  const studentId = (await getUserFromCookies())!.id;

  try {
    const response = await completePayment({
      purchaseOrderId: orderId,
      studentId: studentId,
    });
    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const studentId = (await getUserFromCookies())!.id;

  try {
    const courseIds = await getStudentPurchasedCourseIds(studentId);
    return NextResponse.json(courseIds);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
