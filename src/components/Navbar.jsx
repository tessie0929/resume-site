import { useEffect, useState } from "react";

const items = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("about");

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const sections = items
      .map((x) => document.getElementById(x.id))
      .filter(Boolean);

    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // 选择当前最“可见”的 section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="nav">
      <div className="nav-inner">
        <div className="nav-title">Your Name</div>

        {items.map((x) => (
          <button
            key={x.id}
            onClick={() => go(x.id)}
            className={`nav-btn ${activeId === x.id ? "active" : ""}`}
          >
            {x.label}
          </button>
        ))}
      </div>
    </div>
  );
}
