import React from "react";

/**
 * Animated hand-drawn ink star mark in Michelle's ink-wash style.
 */
export const BrassStar = ({ size = 34, className = "" }) => (
  <video
    src="/assets/ink-star-animated.mp4"
    poster="/assets/ink-star.jpg"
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
 * Minimal hairline rule with the animated ink star in the center.
 */
export const SectionRule = () => (
  <div className="section-divider" aria-hidden="true">
    <span className="section-divider-line" />
    <video
      src="/assets/ink-star-animated.mp4"
      poster="/assets/ink-star.jpg"
      autoPlay
      loop
      muted
      playsInline
      className="section-divider-shell"
    />
    <span className="section-divider-line" />
  </div>
);
