"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function SkillsForm() {
  const { resume, addSkill, updateSkill, removeSkill } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Skills</h3>
        <button onClick={addSkill} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {resume.skills.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No skills added yet.</p>
      )}
      {resume.skills.map((skill) => (
        <div key={skill.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Category</label>
              <input
                value={skill.category}
                onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                placeholder="e.g. Programming Languages"
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Items</label>
              <input
                value={skill.items}
                onChange={(e) => updateSkill(skill.id, { items: e.target.value })}
                placeholder="e.g. JavaScript, Python, Go"
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <button onClick={() => removeSkill(skill.id)} className="text-[10px] text-red-400 hover:text-red-300">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
