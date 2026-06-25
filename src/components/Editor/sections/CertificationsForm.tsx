"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function CertificationsForm() {
  const { resume, addCertification, updateCertification, removeCertification } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Certifications</h3>
        <button onClick={addCertification} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {resume.certifications.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No certifications added yet.</p>
      )}
      {resume.certifications.map((cert) => (
        <div key={cert.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Name</label>
            <input
              value={cert.name}
              onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
              className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Issuer</label>
              <input
                value={cert.issuer}
                onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Date</label>
              <input
                value={cert.date}
                onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <button onClick={() => removeCertification(cert.id)} className="text-[10px] text-red-400 hover:text-red-300">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
