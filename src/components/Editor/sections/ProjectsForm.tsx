"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon, XIcon } from "lucide-react";

export function ProjectsForm() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Projects</h3>
        <Button onClick={addProject} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.projects.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No projects added yet.</p>
      )}
      {resume.projects.map((proj) => (
        <div key={proj.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Project Name</label>
              <Input
                value={proj.name}
                onChange={(e) => updateProject(proj.id, { name: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Role</label>
              <Input
                value={proj.role}
                onChange={(e) => updateProject(proj.id, { role: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Start</label>
              <Input
                value={proj.startDate}
                onChange={(e) => updateProject(proj.id, { startDate: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">End</label>
              <Input
                value={proj.endDate}
                onChange={(e) => updateProject(proj.id, { endDate: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Bullet points</label>
            {proj.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1 mb-1">
                <Input
                  value={bullet}
                  onChange={(e) => {
                    const bullets = [...proj.bullets];
                    bullets[bi] = e.target.value;
                    updateProject(proj.id, { bullets });
                  }}
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => {
                    const bullets = proj.bullets.filter((_, i) => i !== bi);
                    updateProject(proj.id, { bullets });
                  }}
                >
                  <XIcon className="size-3" />
                </Button>
              </div>
            ))}
            <Button
              variant="link"
              size="xs"
              onClick={() => updateProject(proj.id, { bullets: [...proj.bullets, ""] })}
              className="mt-1"
            >
              <PlusIcon className="size-3" />
              Add bullet
            </Button>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeProject(proj.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
