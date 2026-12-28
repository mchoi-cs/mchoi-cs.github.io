import React from "react";
import "../css/Home.css";

export const Home = () => {
  return (
    <div className="home-container">
      <section id="home-component">
        <div className="home-section">
          <h2 className="h2">Hello!</h2>
          <h1>Michelle Choi</h1>
          <p className="home-tagline">CS @ uOttawa.</p>
        </div>

        <div className="home-img-container">
          <video
            className="character"
            src="/assets/birdie-animated.mp4"
            poster="/assets/birdie.jpg"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Animated bird ink wash illustration"
          />
        </div>
      </section>
    </div>
  );
};
