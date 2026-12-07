"use client";

import type { ReactNode } from "react";

export type RevealAnimation =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in"
  | "zoom-in-up";

type RevealProps = {
  children: ReactNode;
  className?: string;
  animation?: RevealAnimation;
  delay?: number;
  duration?: number;
  offset?: number;
  anchorPlacement?: string;
};

const Reveal = ({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration,
  offset,
  anchorPlacement,
}: RevealProps) => {
  return (
    <div
      className={className}
      data-aos={animation}
      data-aos-delay={delay}
      {...(duration !== undefined ? { "data-aos-duration": duration } : {})}
      {...(offset !== undefined ? { "data-aos-offset": offset } : {})}
      {...(anchorPlacement
        ? { "data-aos-anchor-placement": anchorPlacement }
        : {})}
    >
      {children}
    </div>
  );
};

export default Reveal;
