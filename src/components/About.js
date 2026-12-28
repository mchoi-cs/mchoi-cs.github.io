import React from "react";
import { Link } from "react-scroll";
import { SectionRule } from "./Motifs";
import "../css/About.css";

export const About = () => {
  return (
    <div className="about-container">
      <section id="about-component" className="section-container">
        <div className="about-row">
          <div className="about-left">
            <div className="about-text">
              <p>
                Hi, I&apos;m Michelle. I&apos;m a fourth-year Computer Science
                student at the University of Ottawa, graduating in April 2028.
              </p>

              <p>
                I want to work in firmware and robotics, and I approach
                engineering from first principles. While black-box abstractions
                are useful for managing scope in day-to-day work, I believe
                they should never limit how deeply you understand a system,
                especially in firmware and robotics, where subtle failures occur
                right at the hardware boundary.
              </p>

              <p>
                I love programming because technology is the chariot that pulls
                human capability forward. Working directly with the implements,
                building the low-level controls, systems, and interfaces that
                bridge humans to machines, gives the clearest vantage point to
                solve real problems.
              </p>

              <p>
                Check out my{" "}
                <Link
                  to="experience-component"
                  smooth
                  duration={500}
                  className="inline-link"
                >
                  experience
                </Link>{" "}
                and{" "}
                <Link
                  to="projects-component"
                  smooth
                  duration={500}
                  className="inline-link"
                >
                  projects
                </Link>
                .
              </p>

              <p>
                Outside of work, I do hackathons, powerlift, and I&apos;ve been
                learning to draw. You can see my visual studies on{" "}
                <a
                  href="https://charminglines.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  charminglines
                </a>{" "}
                and my gallery on{" "}
                <a
                  href="https://michellechoi-art.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link"
                >
                  my art site
                </a>
                .
              </p>
            </div>

            <figure className="about-drawingWrap">
              <video
                src="/assets/dino-animated.mp4"
                poster="/assets/Dino.jpg"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Animated dinosaur skeleton ink drawing"
                className="about-drawing"
              />
            </figure>
          </div>

          <div className="about-right">
            <figure className="about-photoWrap">
              <video
                src="/assets/dino2-shells-animated.mp4"
                poster="/assets/dino2.png"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Animated shells and starfish ink drawing"
                className="about-photo"
              />
            </figure>

            <a
              href="https://michellechoi-art.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="about-art-link"
              title="View my art gallery"
            >
              <video
                src="/assets/art3-foal-animated.mp4"
                poster="/assets/art3.jpg"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Foal painting linking to Michelle Choi's art gallery"
                className="about-art-painting"
              />
              <span className="about-art-caption">my art site ↗</span>
            </a>
          </div>
        </div>

        <SectionRule />
      </section>
    </div>
  );
};
