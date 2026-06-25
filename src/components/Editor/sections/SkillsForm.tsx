"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon } from "lucide-react";

export function SkillsForm() {
  const { resume, addSkill, updateSkill, removeSkill } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Skills</h3>
        <Button onClick={addSkill} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.skills.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No skills added yet.</p>
      )}
      {resume.skills.map((skill) => (
        <div key={skill.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Category</label>
              <Input
                value={skill.category}
                onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                placeholder="e.g. Programming Languages"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Items</label>
              <Input
                value={skill.items}
                onChange={(e) => updateSkill(skill.id, { items: e.target.value })}
                placeholder="e.g. JavaScript, Python, Go"
              />
            </div>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeSkill(skill.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
