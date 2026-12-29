import { Code2, Server, Terminal } from "lucide-react";
import { skills } from "../data/skills";

const iconMap = {
  code: Code2,
  server: Server,
  terminal: Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="container section">
      <div className="section-header">
        <h2>
          Technical <span>Skills</span>
        </h2>
      </div>

      <div className="grid-3 skills-grid">
        {skills.map(({ category, icon, items }) => {
          const Icon = iconMap[icon] || Code2;

          return (
            <div key={category} className="card skill-card">
              <div className="skill-card-head">
                <Icon size={20} className="skill-icon" />
                <h3>{category}</h3>
              </div>

              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}