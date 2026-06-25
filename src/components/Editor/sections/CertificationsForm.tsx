"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2Icon } from "lucide-react";

export function CertificationsForm() {
  const { resume, addCertification, updateCertification, removeCertification } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Certifications</h3>
        <Button onClick={addCertification} size="xs">
          <PlusIcon className="size-3" />
          Add
        </Button>
      </div>
      {resume.certifications.length === 0 && (
        <p className="text-xs text-muted-foreground italic">No certifications added yet.</p>
      )}
      {resume.certifications.map((cert) => (
        <div key={cert.id} className="border border-border rounded-lg p-3 space-y-2 bg-muted/30">
          <div>
            <label className="text-[10px] text-muted-foreground mb-0.5 block">Name</label>
            <Input
              value={cert.name}
              onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Issuer</label>
              <Input
                value={cert.issuer}
                onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground mb-0.5 block">Date</label>
              <Input
                value={cert.date}
                onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
              />
            </div>
          </div>
          <Button variant="destructive" size="xs" onClick={() => removeCertification(cert.id)}>
            <Trash2Icon className="size-3" />
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
