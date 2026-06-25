"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function ReferencesForm() {
  const { resume, addReference, updateReference, removeReference } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">References</h3>
        <button onClick={addReference} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {resume.references.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No references added yet.</p>
      )}
      {resume.references.map((ref) => (
        <div key={ref.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Name</label>
              <input
                value={ref.name}
                onChange={(e) => updateReference(ref.id, { name: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Position</label>
              <input
                value={ref.position}
                onChange={(e) => updateReference(ref.id, { position: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Company</label>
            <input
              value={ref.company}
              onChange={(e) => updateReference(ref.id, { company: e.target.value })}
              className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Email</label>
              <input
                value={ref.email}
                onChange={(e) => updateReference(ref.id, { email: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Phone</label>
              <input
                value={ref.phone}
                onChange={(e) => updateReference(ref.id, { phone: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <button onClick={() => removeReference(ref.id)} className="text-[10px] text-red-400 hover:text-red-300">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
