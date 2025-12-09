"use client";

import CoursesPanel from "../../components/CoursesPanel";
import LiveLessonsPanel from "../../components/LiveLessonsPanel";

export default function StudentPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-semibold">Student Page</h1>

      <CoursesPanel />
      <LiveLessonsPanel />
    </div>
  );
}
