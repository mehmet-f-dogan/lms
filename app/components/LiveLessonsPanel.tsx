"use client";

import { LiveLessonInfo } from "@/lib/types";
import { useEffect, useState } from "react";

export default function LiveLessonsPanel() {
  const [liveLessons, setLiveLessons] = useState<LiveLessonInfo[]>([]);

  async function loadLiveLessions() {
    const liveLessonsRes = await fetch("/api/live-lessons", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (liveLessonsRes.ok) {
      setLiveLessons(await liveLessonsRes.json());
    }
  }

  async function requestLiveLesson() {
    const liveLessonsRes = await fetch("/api/live-lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (liveLessonsRes.ok) {
      setLiveLessons([...liveLessons, await liveLessonsRes.json()]);
    }
  }

  useEffect(() => {
    loadLiveLessions();
  }, []);

  return (
    <section className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-semibold">Live Lessons</h2>

        <button
          onClick={requestLiveLesson}
          className="py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium shadow-sm"
        >
          Request Live Lesson
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {liveLessons.map((l) => (
          <div
            key={l.date}
            className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold">{l.username}</h3>
            <p className="text-gray-600 mt-2">{l.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
