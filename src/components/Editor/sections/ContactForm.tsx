"use client";

import { useResumeStore } from "@/lib/useResumeStore";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  const { resume, setContact } = useResumeStore();
  const c = resume.contact;

  const fields: { label: string; key: keyof typeof c; type?: string }[] = [
    { label: "Full Name", key: "fullName" },
    { label: "Email", key: "email", type: "email" },
    { label: "Phone", key: "phone" },
    { label: "Location", key: "location" },
    { label: "Website", key: "website" },
    { label: "LinkedIn", key: "linkedin" },
  ];

  return (
    <div className="space-y-3">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="text-xs text-muted-foreground mb-1 block">{f.label}</label>
          <Input
            type={f.type ?? "text"}
            value={c[f.key]}
            onChange={(e) => setContact({ ...c, [f.key]: e.target.value })}
          />
        </div>
      ))}
    </div>
  );
}
