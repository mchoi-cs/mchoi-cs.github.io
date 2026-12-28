import React from "react";

/**
 * Animated hand-drawn little starfish/seashell mark from Michelle's own dino2.png study.
 */
export const BrassStar = ({ size = 28, className = "" }) => (
  <video
    src="/assets/little-shell-animated.mp4"
    poster="/assets/little-shell.png"
    width={size}
    height={size}
    autoPlay
    loop
    muted
    playsInline
    className={`motif-shell ${className}`}
    aria-hidden="true"
  />
);

/**
 * Minimal hairline rule with the animated little seashell/starfish doodle in the center.
 */
export const SectionRule = () => (
  <div className="section-divider" aria-hidden="true">
    <span className="section-divider-line" />
    <video
      src="/assets/little-shell-animated.mp4"
      poster="/assets/little-shell.png"
      autoPlay
      loop
      muted
      playsInline
      className="section-divider-shell"
    />
    <span className="section-divider-line" />
  </div>
);
