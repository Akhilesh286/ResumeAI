"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon } from "lucide-react";

export function LanguagesForm() {
  const { resume, addLanguage, updateLanguage, removeLanguage } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Languages</h3>
        <Button onClick={addLanguage} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.languages.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No languages added yet.</p>
      )}
      {resume.languages.map((lang) => (
        <div key={lang.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Language</label>
              <Input
                value={lang.name}
                onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Proficiency</label>
              <Input
                value={lang.proficiency}
                onChange={(e) => updateLanguage(lang.id, { proficiency: e.target.value })}
                placeholder="e.g. Native, Fluent, Intermediate"
              />
            </div>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeLanguage(lang.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
