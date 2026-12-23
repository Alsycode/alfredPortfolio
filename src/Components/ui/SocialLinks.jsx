import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import { activeSocials } from "../../assets/site_data";
import "./SocialLinks.css";

const ICONS = { linkedin: FaLinkedin, github: FaGithub, upwork: SiUpwork };

const SocialLinks = ({ className = "" }) => {
  if (!activeSocials.length) return null;
  return (
    <ul className={`social-links ${className}`} aria-label="Profiles">
      {activeSocials.map(({ id, label, url }) => {
        const Icon = ICONS[id] ?? FiExternalLink;
        return (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default SocialLinks;
