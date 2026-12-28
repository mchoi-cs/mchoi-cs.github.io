import React from "react";
import { SectionRule } from "./Motifs";
import "../css/About.css";

const ExperienceItem = ({
  company,
  roleLine,
  desc,
  technologies,
  website,
  date,
  imgSrc,
  videoSrc,
  imgAlt,
  isPainting = false,
}) => {
  const displayUrl = website ? website.replace(/^https?:\/\//, "") : "";
  const mediaClass = isPainting
    ? "exp-doodle exp-doodle--painting"
    : "exp-doodle";

  const mediaNode = videoSrc ? (
    <video
      className={mediaClass}
      src={videoSrc}
      poster={imgSrc}
      autoPlay
      loop
      muted
      playsInline
      aria-label={imgAlt || ""}
    />
  ) : (
    <img className={mediaClass} src={imgSrc} alt={imgAlt || ""} />
  );

  return (
    <article className="exp-item">
      <div className="exp-left">
        <h3 className="exp-company">{company}</h3>
        <p className="exp-role">{roleLine}</p>

        {desc ? <p className="exp-desc">{desc}</p> : null}

        {technologies ? (
          <p className="project-tech">
            <span className="project-tech-label">technologies:</span>{" "}
            {technologies}
          </p>
        ) : null}

        {website ? (
          <a
            className="exp-link"
            href={website}
            target="_blank"
            rel="noreferrer"
          >
            {displayUrl}
          </a>
        ) : null}
      </div>

      <div className="exp-right">
        <div className="exp-date">{date}</div>

        {imgSrc || videoSrc ? (
          <div
            className={`exp-doodleWrap ${
              isPainting ? "exp-doodleWrap--painting" : ""
            }`}
          >
            {website ? (
              <a href={website} target="_blank" rel="noreferrer">
                {mediaNode}
              </a>
            ) : (
              mediaNode
            )}
          </div>
        ) : null}
      </div>
    </article>
  );
};

export const Experience = () => {
  return (
    <div className="experience-container">
      <section id="experience-component" className="section-container">
        <h2>Experience</h2>

        <div className="experience-list">
          <ExperienceItem
            company="Ericsson"
            roleLine="Software Engineering Intern"
            desc="Cloud RAN Layer 1"
            technologies="C++, Python, AWS Bedrock"
            website="https://www.ericsson.com"
            date="September 2026 - December 2026"
            imgSrc="/assets/art3.jpg"
            videoSrc="/assets/art3-foal-animated.mp4"
            imgAlt="Animated foal painting by Michelle Choi"
            isPainting
          />

          <ExperienceItem
            company="Ford"
            roleLine="DevOps"
            desc="Embedded pipeline"
            technologies="Jenkins, Docker, Python, Bash"
            website="https://www.ford.com"
            date="September 2025 - August 2026"
            imgSrc="/assets/car.jpeg"
            videoSrc="/assets/car-animated.mp4"
            imgAlt="Animated Ford truck ink doodle"
          />
        </div>

        <SectionRule />
      </section>
    </div>
  );
};
