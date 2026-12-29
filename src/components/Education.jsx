import { GraduationCap } from "lucide-react";
import { profile } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="section-block">
      <div className="section-header">
        <h2 className="section-title">
          Edu<span>cation</span>
        </h2>
      </div>

      <div className="container grid-3">
        {profile.education.map((edu, index) => (
          <div key={index} className="card">
            <GraduationCap
              size={24}
              style={{ color: "var(--accent)", marginBottom: "0.75rem" }}
            />
            <h3>{edu.degree}</h3>
            <p>{edu.institution}</p>
            <p style={{ marginTop: "0.35rem", fontSize: "0.85rem" }}>
              {edu.location}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}