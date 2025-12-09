import { getCourse, getStudent } from "@/lib/db";
import {
  CoursePurchaseOrder,
  CoursePurchase,
  PaymentRequest,
  PaymentResponse,
  CoursePurchaseOrderRequest,
  CoursePurchaseOrderResponse,
} from "../lib/types";
import { submitNotification } from "./NotificationsService";

const purchaseOrders: CoursePurchaseOrder[] = [];
const purchases: CoursePurchase[] = [];
let lastOrderId = 0;
let lastPurchaseId = 0;

export async function createPurchaseOrder(
  req: CoursePurchaseOrderRequest
): Promise<CoursePurchaseOrderResponse> {
  const student = await getStudent(req.studentId);
  const course = await getCourse(req.courseId);

  if (!student) {
    throw new Error("Student not found");
  }

  lastOrderId++;
  const order: CoursePurchaseOrder = {
    id: lastOrderId,
    student: student,
    course: course,
  };

  purchaseOrders.push(order);
  return {
    orderId: lastOrderId,
  };
}

export async function completePayment(
  request: PaymentRequest
): Promise<PaymentResponse> {
  const order = purchaseOrders.find((o) => o.id === request.purchaseOrderId);

  if (!order) {
    return { ok: false, msg: "Purchase order not found" };
  }

  if (order.student.id !== request.studentId) {
    return { ok: false, msg: "Student mismatch" };
  }

  lastPurchaseId++;
  const purchase: CoursePurchase = {
    id: lastPurchaseId,
    order: order,
  };

  purchases.push(purchase);
  submitNotification(
    order.course.instructor.id,
    `${order.student.username} has bought course ${order.course.name} from you!`
  );
  return { ok: true };
}

export async function getStudentPurchasedCourseIds(
  studentId: number
): Promise<number[]> {
  return purchases
    .filter((p) => p.order.student.id === studentId)
    .map((p) => p.order.course.id);
}
