"use client";

import { Notification } from "@/lib/types";
import { useEffect, useState } from "react";

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      const res = await fetch("/api/notifications");
      if (!res.ok) return;

      const data = await res.json();
      setNotifications(data);
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-3xl mx-auto py-8 px-4">
      <div className="border rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Notifications</h2>

        {notifications.length === 0 ? (
          <p className="text-gray-500 text-sm italic">
            No notifications right now.
          </p>
        ) : (
          <ul className="space-y-3">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
              >
                {n.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
