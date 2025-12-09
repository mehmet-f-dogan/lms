import { NextRequest, NextResponse } from "next/server";
import { CoursePurchaseOrderRequest } from "@/lib/types";
import { createPurchaseOrder } from "@/services/PaymentService";
import { getUserFromCookies } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { courseId } = await req.json();
  const studentId = (await getUserFromCookies())!.id;

  try {
    const response = await createPurchaseOrder({
      courseId: courseId,
      studentId: studentId,
    });
    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
