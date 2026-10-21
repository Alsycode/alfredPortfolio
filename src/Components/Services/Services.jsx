// src/Components/Services/Services.jsx
import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Check, ArrowRight } from "lucide-react";
import "./Services.css";
import Services_Data from "../../assets/services_data";
import HudButton from "../ui/HudButton";

const ServiceCard = ({ service }) => (
  <article className={`svc-card ${service.s_featured ? "is-featured" : ""}`}>
    {service.s_featured && <span className="svc-card__badge">Most popular</span>}

    <span className="svc-card__no">{service.s_no}</span>
    <h3 className="svc-card__name">{service.s_name}</h3>
    <p className="svc-card__desc">{service.s_desc}</p>

    <div className="svc-card__price-row">
      <span className="svc-card__price">{service.s_price}</span>
      <span className="svc-card__timeline">{service.s_timeline}</span>
    </div>

    <ul className="svc-card__features">
      {service.s_features.map((feat, i) => (
        <li key={i}>
          <Check size={14} strokeWidth={2.5} aria-hidden="true" />
          {feat}
        </li>
      ))}
    </ul>

    <HudButton
      label="Discuss this project"
      icon={<ArrowRight size={15} strokeWidth={2.5} />}
      as={AnchorLink}
      href="#contact"
      offset={50}
      size="sm"
      tone={service.s_featured ? "magenta" : "dim"}
      className="svc-card__cta"
    />
  </article>
);

const Services = () => {
  return (
    <section id="services" className="services" aria-label="Services and pricing">
      <div className="services-bg" aria-hidden="true" />

      <header className="title-box services-head">
        <div>
          <span className="services-tag">
            <i aria-hidden="true">{"//"}</i>
            <b>01.5</b>
            <span className="services-tag__dash" aria-hidden="true" />
            What I offer
            <span className="services-tag__rule" aria-hidden="true" />
          </span>
          <h2 className="services-h">
            <span className="services-h-light">HOW I CAN</span>{" "}
            <span className="services-h-neon" data-text="HELP">HELP</span>
          </h2>
          <p className="services-lead">
            Pick the scope closest to what you need — every project starts
            with a free, no-pressure chat to scope the details.
          </p>
        </div>
      </header>

      <div className="services-grid">
        {Services_Data.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
