"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PlusIcon, Trash2Icon, XIcon } from "lucide-react";

export function ExperienceForm() {
  const { resume, addExperience, updateExperience, removeExperience } = useResumeStore();
  const items = resume.experience;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Experience</h3>
        <Button onClick={addExperience} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {items.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No experience added yet.</p>
      )}
      {items.map((exp) => (
        <div key={exp.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Position</label>
              <Input
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Company</label>
              <Input
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Start</label>
              <Input
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                placeholder="e.g. Jan 2020"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">End</label>
              <Input
                value={exp.current ? "" : exp.endDate}
                onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                placeholder="e.g. Mar 2023"
                disabled={exp.current}
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                <Checkbox
                  checked={exp.current}
                  onCheckedChange={(checked) =>
                    updateExperience(exp.id, {
                      current: checked === true,
                      endDate: checked === true ? "" : exp.endDate,
                    })
                  }
                />
                Current
              </label>
            </div>
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Location</label>
            <Input
              value={exp.location}
              onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
            />
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Bullet points</label>
            {exp.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1 mb-1">
                <Input
                  value={bullet}
                  onChange={(e) => {
                    const bullets = [...exp.bullets];
                    bullets[bi] = e.target.value;
                    updateExperience(exp.id, { bullets });
                  }}
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => {
                    const bullets = exp.bullets.filter((_, i) => i !== bi);
                    updateExperience(exp.id, { bullets });
                  }}
                >
                  <XIcon className="size-3" />
                </Button>
              </div>
            ))}
            <Button
              variant="link"
              size="xs"
              onClick={() => updateExperience(exp.id, { bullets: [...exp.bullets, ""] })}
              className="mt-1"
            >
              <PlusIcon className="size-3" />
              Add bullet
            </Button>
          </div>
          <Button
            variant="destructive"
            size="xs"
            onClick={() => removeExperience(exp.id)}
          >
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
