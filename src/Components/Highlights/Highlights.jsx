// src/Components/Highlights/Highlights.jsx
import React from "react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import "./Highlights.css";
import highlights_data from "../../assets/highlights_data";

const HighlightCard = ({ item }) => (
  <article className="hl-card">
    <CheckCircle2 className="hl-card__icon" aria-hidden="true" size={22} />
    <span className="hl-card__tag">{item.tag}</span>
    <h3 className="hl-card__project">{item.project}</h3>
    <p className="hl-card__text">{item.outcome}</p>
    {item.link && (
      <a
        className="hl-card__link"
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        View live site
        <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
      </a>
    )}
  </article>
);

const Highlights = () => {
  if (!highlights_data?.length) return null;

  return (
    <section id="highlights" className="highlights" aria-label="Project highlights">
      <div className="highlights-bg" aria-hidden="true" />

      <header className="title-box highlights-head">
        <div>
          <span className="highlights-tag">
            <i aria-hidden="true">{"//"}</i>
            <b>2.5</b>
            <span className="highlights-tag__dash" aria-hidden="true" />
            Shipped, not mocked up
            <span className="highlights-tag__rule" aria-hidden="true" />
          </span>
          <h2 className="highlights-h">
            <span className="highlights-h-light">REAL PROJECTS,</span>{" "}
            <span className="highlights-h-neon" data-text="LIVE">LIVE</span>
          </h2>
          <p className="highlights-lead">
            A few of the projects below are live right now. Click through and
            see them running, not just screenshots.
          </p>
        </div>
      </header>

      <div className="highlights-grid">
        {highlights_data.map((item, i) => (
          <HighlightCard key={i} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Highlights;
