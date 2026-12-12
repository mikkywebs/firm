type LogoProps = {
  className?: string;
  /** When true, renders only the scales-of-justice mark (no wordmark). */
  markOnly?: boolean;
  /** When true, renders light gold wordmark suited to dark backgrounds. */
  dark?: boolean;
};

/**
 * Refined vector rendering of the FIRM mark: scales of justice with an
 * interwoven red ribbon through the centre post, gold wordmark and star rule.
 * Built as a clean SVG so it stays crisp at any size (favicon, header, splash).
 */
export default function Logo({ className, markOnly = false, dark = true }: LogoProps) {
  const red = "url(#firm-red-gradient)";
  const gold = dark ? "#e4c77e" : "#7a1430";

  return (
    <svg
      viewBox={markOnly ? "0 0 200 200" : "0 0 200 260"}
      className={className}
      role="img"
      aria-label="FIRM — Fair Indigenous Reparations Mandate"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="firm-red-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c0273f" />
          <stop offset="100%" stopColor="#7a1430" />
        </linearGradient>
      </defs>

      {/* Crossbar */}
      <path
        d="M46 46 C 56 40, 70 40, 78 46 L 100 56 L 122 46 C 130 40, 144 40, 154 46"
        fill="none"
        stroke={red}
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Left pan */}
      <path
        d="M46 46 L 24 92 A 30 20 0 0 0 68 92 Z"
        fill="none"
        stroke={red}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Left pan base */}
      <path
        d="M22 96 A 24 10 0 0 0 70 96"
        fill="none"
        stroke={red}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Right pan */}
      <path
        d="M154 46 L 132 92 A 30 20 0 0 0 176 92 Z"
        fill="none"
        stroke={red}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Right pan base */}
      <path
        d="M130 96 A 24 10 0 0 0 178 96"
        fill="none"
        stroke={red}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Interwoven zigzag centre post */}
      <path
        d="M100 50 L 112 68 L 88 86 L 112 104 L 88 122 L 112 140 L 100 156"
        fill="none"
        stroke={red}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Base */}
      <path
        d="M70 168 C 80 160, 90 160, 100 164 C 110 160, 120 160, 130 168 L 140 176 C 128 182, 112 184, 100 184 C 88 184, 72 182, 60 176 Z"
        fill="none"
        stroke={red}
        strokeWidth="7"
        strokeLinejoin="round"
      />

      {!markOnly && (
        <g>
          <text
            x="100"
            y="222"
            textAnchor="middle"
            fontFamily="Georgia, 'Playfair Display', serif"
            fontWeight="700"
            fontSize="44"
            fill={gold}
            letterSpacing="2"
          >
            FIRM
          </text>
          <line x1="20" y1="238" x2="92" y2="238" stroke={gold} strokeWidth="1.5" />
          <path d="M100 232 L103 238 L109 238 L104 242 L106 248 L100 244 L94 248 L96 242 L91 238 L97 238 Z" fill={gold} />
          <line x1="108" y1="238" x2="180" y2="238" stroke={gold} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
