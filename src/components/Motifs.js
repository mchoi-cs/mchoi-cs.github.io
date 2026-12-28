import React from "react";

/**
 * Hand-drawn little starfish/seashell mark cropped from Michelle's ink study.
 */
export const BrassStar = ({ size = 24, className = "" }) => (
  <img
    src="/assets/little-shell.png"
    alt=""
    width={size}
    height={size}
    className={`motif-shell ${className}`}
    aria-hidden="true"
  />
);

/**
 * Minimal hairline rule with the little hand-drawn seashell/starfish doodle in the center.
 */
export const SectionRule = () => (
  <div className="section-divider" aria-hidden="true">
    <span className="section-divider-line" />
    <img
      src="/assets/little-shell.png"
      alt=""
      className="section-divider-shell"
    />
    <span className="section-divider-line" />
  </div>
);
