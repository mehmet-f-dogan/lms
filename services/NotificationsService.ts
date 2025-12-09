import { Notification } from "../lib/types";

const notifications: Notification[] = [];
let lastNotificationId = -1;

export async function getInstructorNotifications(instructorId: number) {
  return notifications.filter((l) => l.targetId == instructorId);
}

export async function submitNotification(
  instructorId: number,
  message: string
) {
  lastNotificationId++;
  notifications.push({
    id: lastNotificationId,
    targetId: instructorId,
    text: message,
  });
}
