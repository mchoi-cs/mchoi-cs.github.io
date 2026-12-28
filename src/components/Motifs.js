import React from "react";

/**
 * Animated little sparrow mark from Michelle's own birdie.jpg study.
 */
export const BrassStar = ({ size = 38, className = "" }) => (
  <video
    src="/assets/sparrow-mark-animated.mp4"
    poster="/assets/sparrow-mark.jpg"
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
 * Minimal hairline rule with the animated sparrow doodle in the center.
 */
export const SectionRule = () => (
  <div className="section-divider" aria-hidden="true">
    <span className="section-divider-line" />
    <video
      src="/assets/sparrow-mark-animated.mp4"
      poster="/assets/sparrow-mark.jpg"
      autoPlay
      loop
      muted
      playsInline
      className="section-divider-shell"
    />
    <span className="section-divider-line" />
  </div>
);
