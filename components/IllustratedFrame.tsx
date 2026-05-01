"use client";
import { cn } from "@/lib/utils";

interface Props {
  prompt: string;
  imagePath?: string;
  seed?: string;
  themeColors?: { primary: string; accent: string; paper: string };
  className?: string;
  aspect?: "square" | "portrait" | "landscape" | "wide" | "tall";
  children?: React.ReactNode;
}

const ASPECT: Record<NonNullable<Props["aspect"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  tall: "aspect-[9/16]",
};

// Deterministic hash for varying patterns by seed.
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const PATTERNS = [
  // Pattern 0 — concentric arches (mihrab/temple gateway)
  (color: string) =>
    `<g stroke="${color}" stroke-width="0.4" fill="none" opacity="0.5">
      <path d="M 50 20 Q 30 30 30 60 L 30 90 L 70 90 L 70 60 Q 70 30 50 20 Z" />
      <path d="M 50 30 Q 36 36 36 62 L 36 80 L 64 80 L 64 62 Q 64 36 50 30 Z" />
      <path d="M 50 40 Q 42 44 42 64 L 42 70 L 58 70 L 58 64 Q 58 44 50 40 Z" />
    </g>`,
  // Pattern 1 — lotus medallion
  (color: string) =>
    `<g stroke="${color}" stroke-width="0.4" fill="none" opacity="0.55" transform="translate(50 50)">
      ${[0, 60, 120, 180, 240, 300]
        .map(
          (deg) =>
            `<ellipse rx="6" ry="22" transform="rotate(${deg})" />`,
        )
        .join("")}
      <circle r="6" fill="${color}" opacity="0.6" />
      <circle r="22" />
      <circle r="30" />
    </g>`,
  // Pattern 2 — chevron arches (Hampi-style)
  (color: string) =>
    `<g stroke="${color}" stroke-width="0.5" fill="none" opacity="0.45">
      ${[0, 1, 2, 3]
        .map(
          (i) =>
            `<polyline points="0,${30 + i * 12} 25,${45 + i * 12} 50,${30 + i * 12} 75,${45 + i * 12} 100,${30 + i * 12}" />`,
        )
        .join("")}
    </g>`,
  // Pattern 3 — quatrefoil grid (Mughal jali)
  (color: string) =>
    `<g stroke="${color}" stroke-width="0.4" fill="none" opacity="0.4">
      ${[20, 50, 80]
        .flatMap((y) =>
          [20, 50, 80].map(
            (x) => `
              <circle cx="${x - 5}" cy="${y}" r="5" />
              <circle cx="${x + 5}" cy="${y}" r="5" />
              <circle cx="${x}" cy="${y - 5}" r="5" />
              <circle cx="${x}" cy="${y + 5}" r="5" />
            `,
          ),
        )
        .join("")}
    </g>`,
  // Pattern 4 — stylised waves (river / sea)
  (color: string) =>
    `<g stroke="${color}" stroke-width="0.6" fill="none" opacity="0.4">
      ${[40, 55, 70, 85]
        .map(
          (y) =>
            `<path d="M 0 ${y} Q 15 ${y - 5} 30 ${y} T 60 ${y} T 90 ${y} T 100 ${y}" />`,
        )
        .join("")}
    </g>`,
];

const ORNAMENT_CORNER = (color: string) =>
  `<g stroke="${color}" stroke-width="0.5" fill="none">
    <path d="M 0 6 L 0 0 L 6 0 M 0 3 L 3 3 L 3 0" />
  </g>`;

export function IllustratedFrame({
  prompt,
  imagePath,
  seed,
  themeColors = { primary: "#8B2E1F", accent: "#D4A437", paper: "#F5E9CF" },
  className,
  aspect = "landscape",
  children,
}: Props) {
  // Use a real image when one is provided.
  if (imagePath) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-md",
          ASPECT[aspect],
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagePath}
          alt={prompt}
          className="h-full w-full object-cover"
        />
        {children}
      </div>
    );
  }

  const seedStr = seed ?? prompt;
  const patternIdx = hash(seedStr) % PATTERNS.length;
  const pattern = PATTERNS[patternIdx](themeColors.primary);

  // SVG-as-data-URI for the background pattern.
  const svg = `<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="80%">
      <stop offset="0%" stop-color="${themeColors.paper}" />
      <stop offset="100%" stop-color="${themeColors.accent}" stop-opacity="0.55" />
    </radialGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${hash(seedStr) % 100}" />
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0" />
    </filter>
  </defs>
  <rect width="100" height="100" fill="url(#g)" />
  <rect width="100" height="100" filter="url(#grain)" />
  ${pattern}
  <g transform="translate(0 0)">${ORNAMENT_CORNER(themeColors.primary)}</g>
  <g transform="translate(100 0) rotate(90)">${ORNAMENT_CORNER(themeColors.primary)}</g>
  <g transform="translate(100 100) rotate(180)">${ORNAMENT_CORNER(themeColors.primary)}</g>
  <g transform="translate(0 100) rotate(270)">${ORNAMENT_CORNER(themeColors.primary)}</g>
  <rect x="3" y="3" width="94" height="94" stroke="${themeColors.primary}" stroke-width="0.3" fill="none" opacity="0.4" />
</svg>`;

  const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md",
        ASPECT[aspect],
        className,
      )}
      style={{
        backgroundImage: `url("${dataUri}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-8">
        <p
          className="text-center font-serif text-sm italic leading-relaxed"
          style={{ color: themeColors.primary, opacity: 0.45 }}
        >
          {prompt.slice(0, 140)}
          {prompt.length > 140 ? "…" : ""}
        </p>
      </div>
      {children}
    </div>
  );
}
