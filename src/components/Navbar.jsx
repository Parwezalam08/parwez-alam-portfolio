import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  User,
  Code2,
  FolderGit2,
  GraduationCap,
  Award,
  Mail,
} from "lucide-react";

const navItems = [
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Certifications", href: "#certifications", icon: Award },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  const handleClose = () => setOpen(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (open && navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [open]);

  return (
    <header className="navbar" ref={navRef}>
      <nav className="container nav-inner">
        <a href="#home" className="nav-logo" onClick={handleClose}>
          Parwez Alam
        </a>

        <button
          type="button"
          className="menu-btn"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} onClick={handleClose}>
                <Icon size={16} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}