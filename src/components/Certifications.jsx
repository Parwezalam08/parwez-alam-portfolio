import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Full Stack Web Development (Sigma 9.0)",
    issuer: "Apna College - (Instructed by Shradha Khapra)",
    tags: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    link: "/web-dev.pdf",
  },
  {
    title: "Data Structures & Algorithms in Java",
    issuer: "Apna College - (Instructed by Shradha Khapra)",
    tags: ["Java", "Recursion", "OOP", "Problem Solving"],
    link: "/DSA.pdf",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-block">
      <div className="section-header">
        <h2 className="section-title">
          Certifi<span>cations</span>
        </h2>
      </div>

      <div className="container cert-list">
        {certificates.map(({ title, issuer, tags, link }) => (
          <div className="cert-card" key={title}>
            <div className="cert-info">
              <div className="cert-icon" aria-hidden="true">
                <Award size={22} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{issuer}</p>
                <div className="tags">
                  {tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline cert-btn"
            >
              View Certificate <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}