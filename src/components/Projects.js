import React from "react";
import "../css/About.css";
import "../css/Projects.css";

const ProjectItem = ({
  title,
  blurb,
  technologies,
  link,
  date,
  imgSrc,
  videoSrc,
  imgAlt,
  demoLink,
  isDoodle = true,
}) => {
  const cleanLink = link ? link.trim() : "";
  const displayUrl = cleanLink ? cleanLink.replace(/^https?:\/\//, "") : "";

  const mediaNode = videoSrc ? (
    <video
      className="proj-doodle"
      src={videoSrc}
      poster={imgSrc}
      autoPlay
      loop
      muted
      playsInline
      aria-label={imgAlt || ""}
    />
  ) : (
    <img className="proj-doodle" src={imgSrc} alt={imgAlt || ""} />
  );

  return (
    <article className="exp-item">
      <div className="exp-left">
        <h3 className="exp-company">{title}</h3>

        <p className="exp-role">
          {blurb}
          {demoLink ? (
            <>
              {" "}
              <a
                href={demoLink}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                here
              </a>
            </>
          ) : null}
        </p>

        <p className="project-tech">
          <span className="project-tech-label">technologies:</span>{" "}
          {technologies}
        </p>

        {cleanLink ? (
          <a
            className="exp-link"
            href={cleanLink}
            target="_blank"
            rel="noreferrer"
          >
            {displayUrl}
          </a>
        ) : null}
      </div>

      <div className="proj-right">
        <div className="proj-date">{date}</div>

        {imgSrc || videoSrc ? (
          <div
            className={`proj-doodleWrap ${
              isDoodle ? "proj-doodleWrap--ink" : "proj-doodleWrap--card"
            }`}
          >
            {cleanLink ? (
              <a href={cleanLink} target="_blank" rel="noreferrer">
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

export const Projects = () => {
  return (
    <div className="projects-container">
      <section id="projects-component" className="section-container">
        <h2>Projects</h2>

        <div className="experience-list">
          <ProjectItem
            title="Robotic Arm Simulator"
            blurb="Joint-space velocity teleop browser simulator for the UOR25 rover arm driving a rigged Blender armature with keyboard controls and telemetry feedback."
            technologies="Three.js, React, TypeScript, Blender, WebGL"
            link="https://github.com/mchoi-cs/robotic-arm-simulator"
            date="2026"
            imgSrc="/assets/sea-dragons.jpg"
            videoSrc="/assets/sea-dragons-animated.mp4"
            imgAlt="Animated leafy sea dragons ink drawing by Michelle Choi"
            isDoodle
          />

          <ProjectItem
            title="GoodKnight @ ChessHacks"
            blurb="training infrastructure and evaluation pipeline for a neural-network-based chess engine"
            technologies="python, pytorch, docker, aws"
            link="https://github.com/choiIsabelle/GoodKnight"
            date="2025"
            imgSrc="/assets/chess1.jpg"
            videoSrc="/assets/chess-animated.mp4"
            imgAlt="Animated chess knight ink doodle by Michelle Choi"
            isDoodle
          />

          <ProjectItem
            title="BooBooBuddy @ ConuHacks X"
            blurb="🏆 winner of Dialogue's challenge to triage healthcare conditions in natural conversation and use location and voice services to set-up an appointment. Demo it"
            technologies="React, Node.js/express, OpenRouter API, Twilio API, GooglePlaces API, Prisma/SQLite"
            link="https://github.com/mchoi-cs/BooBooBuddy"
            demoLink="https://youtu.be/MM9-h7IDBh0?si=2LGlW-vzDlIDZB3g"
            date="2026"
            imgSrc="/assets/basset-hound.jpg"
            videoSrc="/assets/basset-hound-animated.mp4"
            imgAlt="Animated sad basset hound ink drawing by Michelle Choi"
            isDoodle
          />

          <ProjectItem
            title="TokenTalk @ uOttawa Hack"
            blurb="analyze LLM's ability to retain context windows and semantics in translations of Romantic languages."
            technologies="React, Node.js/express, OpenRouter API"
            link="https://github.com/choiIsabelle/uOttahack8-TokenTalk"
            date="2026"
            imgSrc="/assets/two-dragons.jpg"
            videoSrc="/assets/two-dragons-animated.mp4"
            imgAlt="Animated two dragons ink drawing by Michelle Choi"
            isDoodle
          />
        </div>
      </section>
    </div>
  );
};
