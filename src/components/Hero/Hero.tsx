import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./Hero.css";

export interface HeroProps {
  title: ReactNode;
  /** Terminal-font tagline with a blinking cursor. */
  subtitle?: ReactNode;
  className?: string;
}

/** Centered hero: pixel-font title and terminal tagline with typing cursor. */
export function Hero({ title, subtitle, className }: HeroProps) {
  return (
    <div className={cx("rui-hero", className)}>
      <h1 className="rui-hero-title">{title}</h1>
      {subtitle && <p className="rui-hero-subtitle">{subtitle}</p>}
    </div>
  );
}
