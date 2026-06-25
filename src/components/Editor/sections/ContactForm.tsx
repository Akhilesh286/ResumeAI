"use client";

import { useResumeStore } from "@/lib/useResumeStore";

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
      <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Contact</h3>
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-[10px] text-gray-400 mb-1">{f.label}</label>
          <input
            type={f.type ?? "text"}
            value={c[f.key]}
            onChange={(e) => setContact({ ...c, [f.key]: e.target.value })}
            className="w-full bg-gray-700 text-white text-xs px-2.5 py-1.5 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
}
