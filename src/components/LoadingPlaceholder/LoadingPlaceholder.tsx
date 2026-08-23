import { useMemo } from "react";
import type { CSSProperties } from "react";
import { cx } from "../../cx";
import "./LoadingPlaceholder.css";

const DEFAULT_MESSAGES = [
  "CRUNCHING NUMBERS",
  "RETICULATING SPLINES",
  "FEEDING HAMSTERS",
  "CONSULTING ORACLES",
  "BREWING COFFEE",
  "ASKING NICELY",
  "WARMING UP PIXELS",
  "COUNTING BEANS",
  "SUMMONING DATA",
  "PLEASE HOLD",
];

export interface LoadingPlaceholderProps {
  /** Box height; defaults to 400px (chart-sized). */
  height?: number | string;
  /** Pool of messages to pick from at random. */
  messages?: string[];
  className?: string;
}

/** Loading box with a glitchy CRT-jitter message picked at random. */
export function LoadingPlaceholder({ height = 400, messages = DEFAULT_MESSAGES, className }: LoadingPlaceholderProps) {
  const { message, delay } = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    const randomDelay = Math.floor(Math.random() * 150);
    return { message: messages[randomIndex], delay: randomDelay };
  }, [messages]);

  return (
    <div
      className={cx("rui-loading-placeholder", className)}
      data-message={message}
      style={{ height, "--rui-jitter-delay": `${delay}ms` } as CSSProperties}
    />
  );
}
