import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { experience } from "../data/experience.js";
import { projects } from "../data/projects.js";

function Section({ id, title, tone = "mint", children }) {
  return (
    <section id={id} className={`section tone-${tone}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <Navbar />

      <div className="page">
        <Section id="about" title="About" tone="mint">
          <p className="muted">这里写你的简介：方向、亮点、你在找什么岗位。</p>
        </Section>

        <Section id="experience" title="Experience" tone="lilac">
          <div className="grid">
            {experience.map((x) => (
              <div key={x.id} className="card">
                <h3 style={{ margin: 0 }}>{x.title}</h3>
                <p className="muted" style={{ margin: "8px 0" }}>
                  {x.org} · {x.date}
                </p>
                <p style={{ margin: "8px 0" }}>{x.summary}</p>

                <Link className="pill-link" to={`/experience/${x.id}`}>
                  Read more →
                </Link>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" tone="sky">
          <div className="grid">
            {projects.map((p) => (
              <div key={p.id} className="card">
                <h3 style={{ margin: 0 }}>{p.title}</h3>
                <p className="muted" style={{ margin: "8px 0" }}>
                  {p.date}
                </p>
                <p style={{ margin: "8px 0" }}>{p.summary}</p>

                <Link className="pill-link" to={`/projects/${p.id}`}>
                  Read more →
                </Link>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" tone="peach">
          <p>Python / SQL / Risk Modeling / …</p>
        </Section>

        <Section id="contact" title="Contact" tone="rose">
          <p>邮箱、LinkedIn、GitHub。</p>
        </Section>
      </div>
    </div>
  );
}
