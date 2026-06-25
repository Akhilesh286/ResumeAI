"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function EducationForm() {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Education</h3>
        <button onClick={addEducation} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {resume.education.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No education added yet.</p>
      )}
      {resume.education.map((edu) => (
        <div key={edu.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Institution</label>
            <input
              value={edu.institution}
              onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
              className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Degree</label>
              <input
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Field of Study</label>
              <input
                value={edu.field}
                onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Start</label>
              <input
                value={edu.startDate}
                onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">End</label>
              <input
                value={edu.endDate}
                onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">GPA</label>
              <input
                value={edu.gpa}
                onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <button onClick={() => removeEducation(edu.id)} className="text-[10px] text-red-400 hover:text-red-300">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
