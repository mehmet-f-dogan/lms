"use client";

import { Course } from "@/lib/types";
import { useEffect, useState } from "react";

export default function CoursesPanel() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [purchasedCourseIds, setPurchasedCourseIds] = useState<number[]>([]);

  async function loadPurchases() {
    const purchasedCourseIdsRes = await fetch(
      "/api/courses/complete-purchase",
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );
    if (purchasedCourseIdsRes.ok) {
      setPurchasedCourseIds(await purchasedCourseIdsRes.json());
    }
  }

  useEffect(() => {
    const run = async () => {
      const coursesRes = await fetch("/api/courses", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (coursesRes.ok) {
        setCourses(await coursesRes.json());
      }
      loadPurchases();
    };
    run();
  }, []);

  async function purchaseCourse(courseId: number) {
    const orderRes = await fetch("/api/courses/purchase-order", {
      method: "POST",
      body: JSON.stringify({ courseId }),
      headers: { "Content-Type": "application/json" },
    });
    if (!orderRes.ok) return;

    const { orderId } = await orderRes.json();

    const completeRes = await fetch("/api/courses/complete-purchase", {
      method: "POST",
      body: JSON.stringify({ orderId }),
      headers: { "Content-Type": "application/json" },
    });
    if (!completeRes.ok) return;

    loadPurchases();
  }

  return (
    <section className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold mb-6">Courses</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((c) => {
          const purchased = purchasedCourseIds.includes(c.id);

          return (
            <div
              key={c.id}
              className="border rounded-xl p-6 shadow-sm hover:shadow-md transition bg-white"
            >
              <h3 className="text-xl font-semibold">{c.name}</h3>
              <p className="text-gray-600 mt-1 mb-4">${c.price}</p>

              {!purchased ? (
                <button
                  onClick={() => purchaseCourse(c.id)}
                  className="w-full py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
                >
                  Purchase Course
                </button>
              ) : (
                <p className="text-green-600 font-semibold">Purchased ✓</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
