"use client";

import { useResumeStore } from "@/lib/useResumeStore";

export function ProjectsForm() {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Projects</h3>
        <button onClick={addProject} className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-2 py-0.5 rounded">
          + Add
        </button>
      </div>
      {resume.projects.length === 0 && (
        <p className="text-[10px] text-gray-500 italic">No projects added yet.</p>
      )}
      {resume.projects.map((proj) => (
        <div key={proj.id} className="bg-gray-700/50 rounded p-2.5 space-y-2 border border-gray-600">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Project Name</label>
              <input
                value={proj.name}
                onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Role</label>
              <input
                value={proj.role}
                onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">Start</label>
              <input
                value={proj.startDate}
                onChange={(e) => updateProject(proj.id, { startDate: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 mb-0.5">End</label>
              <input
                value={proj.endDate}
                onChange={(e) => updateProject(proj.id, { endDate: e.target.value })}
                className="w-full bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-gray-400 mb-0.5">Bullet points</label>
            {proj.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1 mb-1">
                <input
                  value={bullet}
                  onChange={(e) => {
                    const bullets = [...proj.bullets];
                    bullets[bi] = e.target.value;
                    updateProject(proj.id, { bullets });
                  }}
                  className="flex-1 bg-gray-700 text-white text-xs px-2 py-1 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
                <button
                  onClick={() => {
                    const bullets = proj.bullets.filter((_, i) => i !== bi);
                    updateProject(proj.id, { bullets });
                  }}
                  className="text-gray-500 hover:text-red-400 text-xs px-1"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              onClick={() => updateProject(proj.id, { bullets: [...proj.bullets, ""] })}
              className="text-[10px] text-blue-400 hover:text-blue-300 mt-1"
            >
              + Add bullet
            </button>
          </div>
          <button onClick={() => removeProject(proj.id)} className="text-[10px] text-red-400 hover:text-red-300">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
