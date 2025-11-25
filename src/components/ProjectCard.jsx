import React from "react";
import "./ProjectCard.css";
import { FaGithub } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";

function ProjectCard({ img, title, description, github, demo }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={img} alt={title} />
      </div>

      <h2 className="project-title">{title}</h2>

      <p className="project-desc">{description}</p>

      <div className="project-buttons">
        <a href={github} target="_blank" className="project-btn">
          <FaGithub /> GitHub
        </a>
        <a href={demo} target="_blank" className="project-btn">
          <BiLinkExternal /> Demo
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
