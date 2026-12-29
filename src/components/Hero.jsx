import { Download, FileText } from "lucide-react";
import { profile } from "../data/profile";
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  MailIcon,
} from "./SocialIcons";

const socialLinks = [
  {
    name: "GitHub",
    href: profile.social.github,
    icon: GitHubIcon,
  },
  {
    name: "LinkedIn",
    href: profile.social.linkedin,
    icon: LinkedInIcon,
  },
  {
    name: "LeetCode",
    href: profile.social.leetcode,
    icon: LeetCodeIcon,
  },
  {
    name: "Email",
    href: `mailto:${profile.email}`,
    icon: MailIcon,
  },
];

export default function Hero() {
  return (
    <section id="home" className="container hero">
      <div className="hero-content">
        <span className="hero-badge">Open to Full Stack Opportunities</span>

        <h1>
          Hi, I'm <span>{profile.name}</span>
        </h1>

        <p className="hero-role">
          Computer Science &amp; Engineering Student |{" "}
          <strong>Full Stack Web Developer</strong>
        </p>

        <p className="hero-tagline">{profile.tagline}</p>

        <div className="hero-actions">
          <a
            href={profile.resumeUrl}
            download="Parwez_Alam_Resume.pdf"
            className="btn btn-primary"
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <FileText size={18} />
            View Resume
          </a>
        </div>

        <div className="social-row">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target={name === "Email" ? undefined : "_blank"}
              rel={name === "Email" ? undefined : "noopener noreferrer"}
              className="social-item"
              aria-label={name}
            >
              <Icon size={20} />
              <span>{name}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="hero-image-wrap">
        <img
          src={profile.images.hero}
          alt={profile.name}
          className="hero-img"
        />
      </div>
    </section>
  );
}