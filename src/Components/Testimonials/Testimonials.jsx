// src/Components/Testimonials/Testimonials.jsx
import React from "react";
import { Star, Quote } from "lucide-react";
import "./Testimonials.css";
import testimonials_data from "../../assets/testimonials_data";

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const TestimonialCard = ({ item }) => (
  <article className="tm-card">
    <Quote className="tm-card__quote-icon" aria-hidden="true" size={22} />
    <div className="tm-card__stars" aria-label={`${item.rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          strokeWidth={1.5}
          className={i < item.rating ? "is-filled" : ""}
        />
      ))}
    </div>
    <p className="tm-card__text">&ldquo;{item.quote}&rdquo;</p>
    <div className="tm-card__person">
      {item.avatar ? (
        <img className="tm-card__avatar" src={item.avatar} alt={item.name} />
      ) : (
        <span className="tm-card__avatar tm-card__avatar--fallback" aria-hidden="true">
          {initials(item.name)}
        </span>
      )}
      <div className="tm-card__who">
        <span className="tm-card__name">{item.name}</span>
        <span className="tm-card__role">{item.role}</span>
      </div>
    </div>
  </article>
);

const Testimonials = () => {
  if (!testimonials_data?.length) return null;

  return (
    <section id="testimonials" className="testimonials" aria-label="Client testimonials">
      <div className="testimonials-bg" aria-hidden="true" />

      <header className="title-box testimonials-head">
        <div>
          <span className="testimonials-tag">
            <i aria-hidden="true">{"//"}</i>
            <b>2.5</b>
            <span className="testimonials-tag__dash" aria-hidden="true" />
            Client feedback
            <span className="testimonials-tag__rule" aria-hidden="true" />
          </span>
          <h2 className="testimonials-h">
            <span className="testimonials-h-light">WHAT CLIENTS</span>{" "}
            <span className="testimonials-h-neon" data-text="SAY">SAY</span>
          </h2>
        </div>
      </header>

      <div className="testimonials-grid">
        {testimonials_data.map((item, i) => (
          <TestimonialCard key={i} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
