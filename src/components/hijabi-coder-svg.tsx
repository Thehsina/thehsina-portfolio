export type HijabiPoseMode = "wave" | "walk" | "run" | "fly" | "rope" | "jump";

interface HijabiCoderSvgProps {
  mode: HijabiPoseMode;
  isJumping?: boolean;
  className?: string;
}

/**
 * Shared cute chibi Hijabi Coder Girl SVG with articulated walk, run, wave,
 * rope-climb, fly, and jump poses.
 */
export function HijabiCoderSvg({
  mode,
  isJumping = false,
  className = "h-[74px] w-[62px] sm:h-[88px] sm:w-[74px]",
}: HijabiCoderSvgProps) {
  const bodyMotionClass = isJumping
    ? "buddy-jump-body"
    : mode === "fly"
      ? "buddy-fly-body"
      : mode === "rope"
        ? "buddy-rope-body"
        : mode === "run"
          ? "buddy-run-body"
          : mode === "walk"
            ? "buddy-walk-body"
            : "buddy-idle";

  const limbAClass =
    mode === "run"
      ? "buddy-limb-a"
      : mode === "walk"
        ? "buddy-walk-limb-a"
        : "";
  const limbBClass =
    mode === "run"
      ? "buddy-limb-b"
      : mode === "walk"
        ? "buddy-walk-limb-b"
        : "";

  const isCheerfulSmile = mode === "wave" || mode === "jump" || isJumping;

  return (
    <svg
      viewBox="0 0 88 106"
      className={`${className} drop-shadow-[0_8px_16px_rgba(24,24,27,0.12)] ${bodyMotionClass}`}
      aria-hidden="true"
    >
      {/* Flying Wing / Paper Plane under feet when flying */}
      {mode === "fly" ? (
        <g>
          <path d="M12 91 L76 81 L54 96 L42 91 Z" fill="#ea580c" />
          <path d="M12 91 L54 96 L48 100 Z" fill="#c2410c" />
          <line
            x1="2"
            y1="62"
            x2="16"
            y2="62"
            stroke="#fb923c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="72"
            x2="18"
            y2="72"
            stroke="#fb923c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <ellipse
          cx="44"
          cy="98"
          rx="16"
          ry="3.5"
          fill="currentColor"
          className="text-ink/10"
        />
      )}

      {/* Running speed lines behind her when running */}
      {mode === "run" ? (
        <g>
          <line
            x1="4"
            y1="56"
            x2="16"
            y2="56"
            stroke="#fb923c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="1"
            y1="66"
            x2="14"
            y2="66"
            stroke="#ea580c"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ) : null}

      {/* Rope behind hands when climbing */}
      {mode === "rope" ? (
        <line
          x1="44"
          y1="0"
          x2="44"
          y2="58"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ) : null}

      {/* Left Leg */}
      <g className={limbAClass} style={{ transformOrigin: "39px 77px" }}>
        {mode === "run" ? (
          <>
            <path
              d="M39 76 Q41 83 36 89"
              fill="none"
              stroke="#27272a"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <rect
              x="34"
              y="87.5"
              width="11"
              height="5.5"
              rx="2.75"
              fill="#ea580c"
              transform="rotate(-12 39 90)"
            />
          </>
        ) : (
          <>
            <rect x="35.5" y="76" width="7" height="15" rx="3.5" fill="#27272a" />
            <rect x="35" y="88.5" width="11.5" height="5" rx="2.5" fill="#ea580c" />
          </>
        )}
      </g>

      {/* Right Leg */}
      <g className={limbBClass} style={{ transformOrigin: "49px 77px" }}>
        {mode === "run" ? (
          <>
            <path
              d="M49 76 Q51 83 46 89"
              fill="none"
              stroke="#18181b"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <rect
              x="44.5"
              y="87.5"
              width="11"
              height="5.5"
              rx="2.75"
              fill="#ea580c"
              stroke="#18181b"
              strokeWidth="1.2"
              transform="rotate(-12 50 90)"
            />
          </>
        ) : (
          <>
            <rect x="45.5" y="76" width="7" height="15" rx="3.5" fill="#18181b" />
            <rect
              x="45"
              y="88.5"
              width="11.5"
              height="5"
              rx="2.5"
              fill="#ea580c"
              stroke="#18181b"
              strokeWidth="1.2"
            />
          </>
        )}
      </g>

      {/* Left Arm */}
      <g className={limbBClass} style={{ transformOrigin: "31px 58px" }}>
        {mode === "rope" ? (
          <>
            <path
              d="M31 58 Q28 42 41 32"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="41" cy="31" r="3.2" fill="#fad4b8" />
          </>
        ) : mode === "run" ? (
          <>
            <path
              d="M31 58 L25 67 L32 69"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="33" cy="69" r="3.1" fill="#fad4b8" />
          </>
        ) : (
          <>
            <path
              d="M31 58 Q25 65 26 73"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="26" cy="73.5" r="3.2" fill="#fad4b8" />
          </>
        )}
      </g>

      {/* Coder Hoodie / Tunic */}
      <rect x="29" y="52" width="30" height="27" rx="10" fill="#18181b" />
      <path
        d="M39 67 L36 69.5 L39 72 M49 67 L52 69.5 L49 72 M45.5 66 L42.5 73"
        fill="none"
        stroke="#fb923c"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right Arm */}
      <g
        className={
          mode === "wave" || mode === "jump"
            ? "buddy-wave-arm"
            : limbAClass
        }
        style={{ transformOrigin: "57px 58px" }}
      >
        {mode === "wave" || mode === "jump" ? (
          <>
            <path
              d="M57 58 Q69 49 71 37"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="71" cy="36" r="3.4" fill="#fad4b8" />
          </>
        ) : mode === "rope" ? (
          <>
            <path
              d="M57 58 Q61 42 47 32"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="47" cy="31" r="3.2" fill="#fad4b8" />
          </>
        ) : mode === "run" ? (
          <>
            <path
              d="M57 58 L62 67 L69 63"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="69.5" cy="62.5" r="3.1" fill="#fad4b8" />
          </>
        ) : (
          <>
            <path
              d="M57 58 Q63 65 62 73"
              fill="none"
              stroke="#18181b"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="62" cy="73.5" r="3.2" fill="#fad4b8" />
          </>
        )}
      </g>

      {/* Headphone Over-Top Band */}
      <path
        d="M19 41 C19 14, 69 14, 69 41"
        fill="none"
        stroke="#18181b"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M29 20 C36 15.5, 52 15.5, 59 20"
        fill="none"
        stroke="#fb923c"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Cute Rounded Hijab Outer Hood */}
      <path
        d="M21 41 C21 20, 67 20, 67 41 C67 53.5, 58.5 61, 44 62 C29.5 61, 21 53.5, 21 41 Z"
        fill="#ea580c"
      />
      <path
        d="M25 50 Q44 64 63 50 C59 60.5, 51 64.5, 44 64.5 C37 64.5, 29 60.5, 25 50 Z"
        fill="#c2410c"
      />
      <path
        d="M26.5 31 C33 23.5, 55 23.5, 61.5 31"
        fill="none"
        stroke="#fb923c"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />

      {/* Larger Chibi Cartoon Face */}
      <ellipse cx="44" cy="41.5" rx="16.5" ry="14.5" fill="#fad4b8" />
      <path
        d="M28 36.5 C31.5 25.5, 56.5 25.5, 60 36.5 C53 31, 35 31, 28 36.5 Z"
        fill="#c2410c"
      />

      {/* Delicate Eyebrows */}
      <path
        d="M34 34.4 Q37.5 32.8 40.5 34.4"
        fill="none"
        stroke="#7c2d12"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M47.5 34.4 Q50.5 32.8 54 34.4"
        fill="none"
        stroke="#7c2d12"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Big Glossy Cartoon Eyes */}
      <g className="buddy-eyes">
        <ellipse cx="37.5" cy="41" rx="3.7" ry="4.5" fill="#18181b" />
        <ellipse
          cx="37.5"
          cy="42.8"
          rx="2.3"
          ry="1.6"
          fill="#b45309"
          fillOpacity="0.7"
        />
        <circle cx="39" cy="39" r="1.45" fill="#ffffff" />
        <circle cx="36.1" cy="43.1" r="0.65" fill="#ffffff" />
        <path
          d="M33.2 38.6 Q35.2 35.8 39.8 36.6"
          fill="none"
          stroke="#18181b"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <ellipse cx="50.5" cy="41" rx="3.7" ry="4.5" fill="#18181b" />
        <ellipse
          cx="50.5"
          cy="42.8"
          rx="2.3"
          ry="1.6"
          fill="#b45309"
          fillOpacity="0.7"
        />
        <circle cx="52" cy="39" r="1.45" fill="#ffffff" />
        <circle cx="49.1" cy="43.1" r="0.65" fill="#ffffff" />
        <path
          d="M54.8 38.6 Q52.8 35.8 48.2 36.6"
          fill="none"
          stroke="#18181b"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Cute Rosy Blush */}
      <ellipse
        cx="32.2"
        cy="45.6"
        rx="3"
        ry="1.7"
        fill="#fb7185"
        fillOpacity="0.45"
      />
      <ellipse
        cx="55.8"
        cy="45.6"
        rx="3"
        ry="1.7"
        fill="#fb7185"
        fillOpacity="0.45"
      />

      {/* Tiny Button Nose */}
      <path
        d="M43.4 44.3 Q44 45 44.6 44.3"
        fill="none"
        stroke="#c28b6b"
        strokeWidth="1.15"
        strokeLinecap="round"
      />

      {/* Cute Cartoon Smile */}
      {isCheerfulSmile ? (
        <g>
          <path
            d="M40.5 47.2 Q44 52.2 47.5 47.2 Z"
            fill="#9f1239"
            stroke="#18181b"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <ellipse cx="44" cy="49.4" rx="1.8" ry="1" fill="#fb7185" />
        </g>
      ) : (
        <path
          d="M40.8 47.6 Q44 50.6 47.2 47.6"
          fill="none"
          stroke="#18181b"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}

      {/* Left & Right Headphone Earcups */}
      <rect x="15.5" y="34.5" width="6.5" height="13.5" rx="3.25" fill="#18181b" />
      <rect x="14.5" y="37" width="3.5" height="8.5" rx="1.75" fill="#fb923c" />
      <rect x="66" y="34.5" width="6.5" height="13.5" rx="3.25" fill="#18181b" />
      <rect x="70" y="37" width="3.5" height="8.5" rx="1.75" fill="#fb923c" />

      {/* Music Note */}
      <text x="72" y="26" fontSize="10" fill="#ea580c" fontWeight="700">
        &#9834;
      </text>
    </svg>
  );
}
