"use client";

import type { ResumeData } from "@/data/resume";

const sectionHeaderStyle = (color: string) =>
  ({
    borderBottom: `2px solid ${color}`,
    paddingBottom: "2px",
    marginBottom: "6px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontSize: "11px",
  }) as React.CSSProperties;

export function ClassicSingleColumn({
  resume,
  scale = 1,
}: {
  resume: ResumeData;
  scale?: number;
}) {
  const { contact, summary, experience, education, skills, certifications, languages, projects, references, customization } = resume;
  const c = customization;
  const color = c.primaryColor;
  const margin = c.pageMargin;

  return (
    <div
      style={{
        fontFamily: c.fontFamily,
        fontSize: `${c.fontSize}pt`,
        lineHeight: c.lineHeight,
        padding: `${margin}px ${margin}px`,
        color: "#1a1a1a",
        backgroundColor: "#ffffff",
        width: "794px",       // A4 width
        minHeight: "1123px",  // A4 height
        transform: `scale(${scale})`,
        transformOrigin: "top center",
        flexShrink: 0,
      }}
    >
      {/* Header / Contact */}
      <div style={{ textAlign: "center", marginBottom: "16px" }}>
        <h1 style={{ fontSize: "22pt", fontWeight: 700, margin: 0, color }}>
          {contact.fullName}
        </h1>
        <div style={{ fontSize: "9pt", color: "#555", marginTop: "4px" }}>
          {[contact.email, contact.phone, contact.location].filter(Boolean).join("  |  ")}
        </div>
        <div style={{ fontSize: "9pt", color: "#555", marginTop: "2px" }}>
          {[contact.website, contact.linkedin].filter(Boolean).join("  |  ")}
        </div>
      </div>

      {/* Summary */}
      {c.showSummary && summary.content && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Professional Summary</div>
          <div style={{ fontSize: `${c.fontSize}pt`, color: "#333", lineHeight: c.lineHeight }}>
            {summary.content}
          </div>
        </div>
      )}

      {/* Experience */}
      {c.showExperience && experience.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Experience</div>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: `${c.fontSize + 1}pt` }}>{exp.position}</span>
                  {exp.company && <span style={{ color: "#555" }}>  —  {exp.company}</span>}
                </div>
                <div style={{ fontSize: "9pt", color: "#666", whiteSpace: "nowrap", marginLeft: "8px" }}>
                  {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                </div>
              </div>
              {exp.location && (
                <div style={{ fontSize: "9pt", color: "#666" }}>{exp.location}</div>
              )}
              {exp.bullets.filter(Boolean).length > 0 && (
                <ul style={{ margin: "4px 0 0 0", paddingLeft: "16px" }}>
                  {exp.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i} style={{ marginBottom: "2px", fontSize: `${c.fontSize}pt`, color: "#333" }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {c.showEducation && education.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Education</div>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontWeight: 700, fontSize: `${c.fontSize + 1}pt` }}>
                  {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                </span>
                <span style={{ fontSize: "9pt", color: "#666", whiteSpace: "nowrap" }}>
                  {edu.startDate} — {edu.endDate}
                </span>
              </div>
              <div style={{ color: "#555" }}>{edu.institution}</div>
              {edu.gpa && <div style={{ fontSize: "9pt", color: "#666" }}>GPA: {edu.gpa}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {c.showSkills && skills.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Skills</div>
          {skills.map((skill) => (
            <div key={skill.id} style={{ marginBottom: "4px" }}>
              {skill.category && (
                <span style={{ fontWeight: 600 }}>{skill.category}: </span>
              )}
              <span style={{ color: "#333" }}>{skill.items}</span>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {c.showCertifications && certifications.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Certifications</div>
          {certifications.map((cert) => (
            <div key={cert.id} style={{ marginBottom: "6px" }}>
              <div style={{ fontWeight: 600 }}>{cert.name}</div>
              <div style={{ fontSize: "9pt", color: "#555" }}>
                {cert.issuer}{cert.date ? ` — ${cert.date}` : ""}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Languages */}
      {c.showLanguages && languages.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Languages</div>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {languages.map((lang) => (
              <div key={lang.id}>
                <span style={{ fontWeight: 600 }}>{lang.name}</span>
                {lang.proficiency && <span style={{ color: "#555" }}> — {lang.proficiency}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {c.showProjects && projects.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>Projects</div>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: `${c.fontSize + 1}pt` }}>{proj.name}</span>
                  {proj.role && <span style={{ color: "#555" }}> — {proj.role}</span>}
                </div>
                <div style={{ fontSize: "9pt", color: "#666", whiteSpace: "nowrap", marginLeft: "8px" }}>
                  {proj.startDate} — {proj.endDate}
                </div>
              </div>
              {proj.bullets.filter(Boolean).length > 0 && (
                <ul style={{ margin: "4px 0 0 0", paddingLeft: "16px" }}>
                  {proj.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i} style={{ marginBottom: "2px", fontSize: `${c.fontSize}pt`, color: "#333" }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* References */}
      {c.showReferences && references.length > 0 && (
        <div style={{ marginBottom: c.sectionSpacing }}>
          <div style={sectionHeaderStyle(color)}>References</div>
          {references.map((ref) => (
            <div key={ref.id} style={{ marginBottom: "6px" }}>
              <div style={{ fontWeight: 600 }}>{ref.name}</div>
              <div style={{ fontSize: "9pt", color: "#555" }}>
                {ref.position}{ref.company ? ` at ${ref.company}` : ""}
              </div>
              <div style={{ fontSize: "9pt", color: "#555" }}>
                {[ref.email, ref.phone].filter(Boolean).join(" | ")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
