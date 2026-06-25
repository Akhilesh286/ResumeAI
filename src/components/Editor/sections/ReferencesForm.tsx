"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon } from "lucide-react";

export function ReferencesForm() {
  const { resume, addReference, updateReference, removeReference } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">References</h3>
        <Button onClick={addReference} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.references.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No references added yet.</p>
      )}
      {resume.references.map((ref) => (
        <div key={ref.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Name</label>
              <Input
                value={ref.name}
                onChange={(e) => updateReference(ref.id, { name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Position</label>
              <Input
                value={ref.position}
                onChange={(e) => updateReference(ref.id, { position: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Company</label>
            <Input
              value={ref.company}
              onChange={(e) => updateReference(ref.id, { company: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Email</label>
              <Input
                value={ref.email}
                onChange={(e) => updateReference(ref.id, { email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Phone</label>
              <Input
                value={ref.phone}
                onChange={(e) => updateReference(ref.id, { phone: e.target.value })}
              />
            </div>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeReference(ref.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
