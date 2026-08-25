import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & {
  /** Width and height in px. Defaults to 1em so the icon scales with text. */
  size?: number | string;
};

/**
 * A small set of 24-grid stroke icons for navigation. Inline SVG, no icon
 * font: the library stays dependency-free and the glyphs pick up
 * `currentColor`. Decorative by default — pair each with a visible or
 * screen-reader label.
 */
function icon(paths: string) {
  return function Icon({ size = "1em", ...rest }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        {...rest}
      >
        <path d={paths} />
      </svg>
    );
  };
}

/** Four tiles: an overview / dashboard. */
export const IconGrid = icon(
  "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z",
);
/** A television with an aerial: series. */
export const IconTv = icon("M2 5h20v13H2zM8 22h8M12 18v4M7 2l5 3 5-3");
/** Books on a shelf: the library. */
export const IconLibrary = icon(
  "M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 15-4-1z",
);
/** A download arrow onto a line: activity. */
export const IconActivity = icon("M12 3v13M6 10l6 6 6-6M4 21h16");
/** A magnifier: search. */
export const IconSearch = icon(
  "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0zM15.5 15.5 21 21",
);
/** A cog: settings. */
export const IconSettings = icon(
  "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1",
);
/** A crescent moon: switch to the dark theme. */
export const IconMoon = icon("M21 13A8 8 0 1 1 11 3a6 6 0 0 0 10 10z");
/** A sun: switch to the light theme. */
export const IconSun = icon(
  "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
);
/** Three bars: the navigation toggle. */
export const IconMenu = icon("M3 6h18M3 12h18M3 18h18");
