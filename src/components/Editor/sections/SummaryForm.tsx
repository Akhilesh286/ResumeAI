"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function SummaryForm() {
  const { resume, setSummary } = useResumeStore();

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Professional Summary</h3>
      <textarea
        value={resume.summary.content}
        onChange={(e) => setSummary({ content: e.target.value })}
        placeholder="Brief summary of your professional background..."
        rows={4}
        className="w-full bg-gray-700 text-white text-xs px-2.5 py-1.5 rounded border border-gray-600 focus:border-blue-500 focus:outline-none resize-vertical"
      />
    </div>
  );
}
