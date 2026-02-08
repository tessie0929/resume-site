import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { experience } from "../data/experience.js";

export default function ExperienceDetail() {
  const { id } = useParams();

  const item = useMemo(() => experience.find((x) => x.id === id), [id]);

  if (!item) {
    return (
      <div style={{ padding: 24, fontFamily: "system-ui" }}>
        <Link to="/">← Back</Link>
        <h1>Not found</h1>
        <p>没有找到这条经历：{id}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, fontFamily: "system-ui", maxWidth: 900, margin: "0 auto" }}>
      <Link to="/">← Back</Link>

      <h1 style={{ marginBottom: 8 }}>{item.title}</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        {item.org} · {item.date} · {item.location}
      </p>

      <p style={{ fontSize: 16 }}>{item.summary}</p>

      <h2>What I did</h2>
      <ul>
        {item.bullets.map((b, i) => (
          <li key={i} style={{ marginBottom: 8 }}>{b}</li>
        ))}
      </ul>

      <h2>Tech</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {item.tech.map((t) => (
          <span key={t} style={{ border: "1px solid #eee", borderRadius: 999, padding: "6px 10px" }}>
            {t}
          </span>
        ))}
      </div>

      {item.links?.length ? (
        <>
          <h2 style={{ marginTop: 24 }}>Links</h2>
          <ul>
            {item.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
