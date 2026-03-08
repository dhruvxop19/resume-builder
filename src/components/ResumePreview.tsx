import { ResumeData } from "@/types/resume";

interface ResumePreviewProps {
  data: ResumeData;
}

const ResumePreview = ({ data }: ResumePreviewProps) => {
  const { heading, education, experience, projects, skills } = data;

  return (
    <div
      className="resume-page"
      style={{
        maxWidth: 816,
        minHeight: 1056,
        padding: "28px 48px 36px 48px",
        fontSize: "14.5px",
        lineHeight: 1.25,
      }}
    >
      {/* Heading */}
      <div className="text-center" style={{ marginBottom: 2 }}>
        <h1 style={{ fontSize: "26px", fontWeight: 700, marginBottom: 2 }}>{heading.fullName}</h1>
        <p style={{ fontSize: "12.5px" }}>
          {heading.phone}
          {heading.phone && heading.email && " | "}
          {heading.email && <a href={`mailto:${heading.email}`}>{heading.email}</a>}
          {heading.email && heading.linkedin && " | "}
          {heading.linkedin && (
            <a href={`https://${heading.linkedin}`} target="_blank" rel="noreferrer">
              {heading.linkedin}
            </a>
          )}
          {heading.linkedin && heading.github && " | "}
          {heading.github && (
            <a href={`https://${heading.github}`} target="_blank" rel="noreferrer">
              {heading.github}
            </a>
          )}
        </p>
      </div>

      {/* Education */}
      {education.length > 0 && (
        <div style={{ marginTop: 6 }}>
          <div className="section-title">Education</div>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: 2 }}>
              <div className="flex justify-between">
                <span className="font-bold">{edu.school}</span>
                <span>{edu.dateRange}</span>
              </div>
              <div className="flex justify-between">
                <span className="italic">{edu.degree}</span>
                <span className="italic">{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div style={{ marginTop: 6 }}>
          <div className="section-title">Experience</div>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: 4 }}>
              <div className="flex justify-between">
                <span className="font-bold">{exp.title}</span>
                <span>{exp.dateRange}</span>
              </div>
              <div className="flex justify-between">
                <span className="italic">{exp.company}</span>
                <span className="italic">{exp.location}</span>
              </div>
              {exp.bullets.length > 0 && (
                <ul>
                  {exp.bullets.map((b, i) => b && <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div style={{ marginTop: 6 }}>
          <div className="section-title">Projects</div>
          {projects.map((proj) => (
            <div key={proj.id} style={{ marginBottom: 4 }}>
              <div className="flex justify-between">
                <span>
                  <span className="font-bold">{proj.name}</span>
                  {proj.techStack && (
                    <span>
                      {" "}
                      | <span className="italic">{proj.techStack}</span>
                    </span>
                  )}
                </span>
                <span>{proj.dateRange}</span>
              </div>
              {proj.bullets.length > 0 && (
                <ul>
                  {proj.bullets.map((b, i) => b && <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Technical Skills */}
      {skills.length > 0 && (
        <div style={{ marginTop: 6 }}>
          <div className="section-title">Technical Skills</div>
          <div style={{ paddingLeft: "4px" }}>
            {skills.map((skill) => (
              <div key={skill.id} style={{ fontSize: "0.92em", lineHeight: 1.35 }}>
                <span className="font-bold">{skill.category}</span>: {skill.values}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
