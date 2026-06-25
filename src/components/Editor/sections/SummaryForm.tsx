"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Textarea } from "@/components/ui/textarea";

export function SummaryForm() {
  const { resume, setSummary } = useResumeStore();

  return (
    <div className="space-y-3">
      <label className="text-xs text-muted-foreground mb-1 block">Professional Summary</label>
      <Textarea
        value={resume.summary.content}
        onChange={(e) => setSummary({ content: e.target.value })}
        placeholder="Brief summary of your professional background..."
        rows={4}
      />
    </div>
  );
}
