"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon } from "lucide-react";

export function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Education</h3>
        <Button onClick={addEducation} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.education.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No education added yet.</p>
      )}
      {resume.education.map((edu) => (
        <div key={edu.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Institution</label>
            <Input
              value={edu.institution}
              onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Degree</label>
              <Input
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Field of Study</label>
              <Input
                value={edu.field}
                onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Start</label>
              <Input
                value={edu.startDate}
                onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">End</label>
              <Input
                value={edu.endDate}
                onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">GPA</label>
              <Input
                value={edu.gpa}
                onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })}
              />
            </div>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeEducation(edu.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
