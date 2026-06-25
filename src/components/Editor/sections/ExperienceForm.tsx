"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function ExperienceForm() {
  const { resume, addExperience, updateExperience, removeExperience } = useResumeStore();
  const items = resume.experience;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Experience</h3>
        <button onClick={addExperience} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {items.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No experience added yet.</p>
      )}
      {items.map((exp) => (
        <div key={exp.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Position</label>
              <input
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Company</label>
              <input
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Start</label>
              <input
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                placeholder="e.g. Jan 2020"
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">End</label>
              <input
                value={exp.current ? "" : exp.endDate}
                onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                placeholder="e.g. Mar 2023"
                disabled={exp.current}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-40"
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-1.5 text-[10px] text-gray-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateExperience(exp.id, { current: e.target.checked, endDate: e.target.checked ? "" : exp.endDate })}
                  className="accent-blue-500"
                />
                Current
              </label>
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Location</label>
            <input
              value={exp.location}
              onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
              className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Bullet points</label>
            {exp.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1 mb-1">
                <input
                  value={bullet}
                  onChange={(e) => {
                    const bullets = [...exp.bullets];
                    bullets[bi] = e.target.value;
                    updateExperience(exp.id, { bullets });
                  }}
                  className="flex-1 bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
                <button
                  onClick={() => {
                    const bullets = exp.bullets.filter((_, i) => i !== bi);
                    updateExperience(exp.id, { bullets });
                  }}
                  className="text-gray-500 hover:text-red-400 text-xs px-1"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              onClick={() => updateExperience(exp.id, { bullets: [...exp.bullets, ""] })}
              className="text-[10px] text-blue-400 hover:text-blue-300 mt-1"
            >
              + Add bullet
            </button>
          </div>
          <button
            onClick={() => removeExperience(exp.id)}
            className="text-[10px] text-red-400 hover:text-red-300"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
