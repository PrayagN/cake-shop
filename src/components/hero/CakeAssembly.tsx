"use client";

import { memo } from "react";
import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";

/* D Cakes · Scroll-driven cake assembly
   Every element below is driven by a single normalised `progress`
   motion value (0 → 1) so the whole illustration is one continuous,
   perfectly reversible choreography. */

interface Stage {
  opacity: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Reveals an object between `start` and `end` of the timeline:
 * fades up quickly, then settles from `rise`px below with a soft overshoot.
 */
function useStage(
  progress: MotionValue<number>,
  start: number,
  end: number,
  rise = 60
): Stage {
  const span = Math.max(end - start, 0.001);
  const opacity = useTransform(
    progress,
    [start, start + span * 0.45],
    [0, 1],
    { clamp: true }
  );
  const y = useTransform(
    progress,
    [start, start + span * 0.72, end],
    [rise, -4, 0],
    { clamp: true }
  );
  return { opacity, y };
}

const GOLD = "url(#dc-gold)";
const SPONGE = "url(#dc-sponge)";
const CREAM = "url(#dc-cream)";
const GANACHE = "url(#dc-ganache)";

function CakeAssembly({
  progress,
  className,
}: {
  progress: MotionValue<number>;
  className?: string;
}) {
  /* One spring smooths the entire timeline, silky on trackpads & touch. */
  const t = useSpring(progress, {
    stiffness: 130,
    damping: 28,
    mass: 0.45,
    restDelta: 0.0005,
  });

  /* Pedestal */
  const plate = useStage(t, 0, 0.09, 46);

  /* The naked layers, bottom to top */
  const sponge1 = useStage(t, 0.05, 0.17, 88);
  const cream1 = useStage(t, 0.12, 0.24, 80);
  const sponge2 = useStage(t, 0.19, 0.31, 76);
  const cream2 = useStage(t, 0.26, 0.37, 68);
  const sponge3 = useStage(t, 0.32, 0.43, 64);
  const topFace = useStage(t, 0.37, 0.45, 26);

  /* Finishing: frosting, ganache, piping, garnish */
  const shell = useStage(t, 0.44, 0.56, 22);
  const shellTop = useStage(t, 0.48, 0.58, 16);
  const ganacheCap = useStage(t, 0.53, 0.63, 14);
  const drips = useStage(t, 0.57, 0.69, 0);
  const seal = useStage(t, 0.6, 0.7, 26);

  const rose1 = useStage(t, 0.63, 0.73, 22);
  const rose2 = useStage(t, 0.66, 0.76, 22);
  const rose3 = useStage(t, 0.69, 0.79, 22);
  const rose4 = useStage(t, 0.72, 0.82, 22);

  const berries = useStage(t, 0.76, 0.85, 16);
  const goldLeaf = useStage(t, 0.81, 0.9, 12);
  const candle = useStage(t, 0.85, 0.93, 34);
  const flame = useStage(t, 0.9, 0.96, 0);
  const sparkles = useStage(t, 0.9, 1, 0);

  return (
    <svg
      viewBox="0 0 520 560"
      className={className}
      role="img"
      aria-label="Illustration of a D Cakes layer cake being assembled: two vanilla sponges layered with fresh cream, coated in ivory frosting and Belgian ganache, crowned with hand-piped cream rosettes, berries and gold leaf."
    >
      <defs>
        <linearGradient id="dc-sponge" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#F3D9B4" />
          <stop offset="55%" stopColor="#E7C69C" />
          <stop offset="100%" stopColor="#D3A87A" />
        </linearGradient>
        <linearGradient id="dc-cream" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="60%" stopColor="#FDF4E6" />
          <stop offset="100%" stopColor="#EEDCC1" />
        </linearGradient>
        <linearGradient id="dc-shell" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#F7EBD9" />
          <stop offset="34%" stopColor="#FFFBF3" />
          <stop offset="72%" stopColor="#F4E6D1" />
          <stop offset="100%" stopColor="#E4D0B4" />
        </linearGradient>
        <linearGradient id="dc-shell-top" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#F2E3CC" />
        </linearGradient>
        <linearGradient id="dc-ganache" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#5C3627" />
          <stop offset="45%" stopColor="#43251B" />
          <stop offset="100%" stopColor="#26150F" />
        </linearGradient>
        <linearGradient id="dc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4DDB2" />
          <stop offset="38%" stopColor="#D8B383" />
          <stop offset="70%" stopColor="#C69C6D" />
          <stop offset="100%" stopColor="#9A7442" />
        </linearGradient>
        <linearGradient id="dc-plate-top" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FBEFD9" />
          <stop offset="55%" stopColor="#EBD3AE" />
          <stop offset="100%" stopColor="#CBA678" />
        </linearGradient>
        <linearGradient id="dc-candle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFCF5" />
          <stop offset="55%" stopColor="#F6E9D5" />
          <stop offset="100%" stopColor="#E3CDAE" />
        </linearGradient>
        <linearGradient id="dc-rose" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFEFB" />
          <stop offset="62%" stopColor="#FBF1E1" />
          <stop offset="100%" stopColor="#E9D6B9" />
        </linearGradient>
        <linearGradient id="dc-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#D9772F" />
          <stop offset="45%" stopColor="#F2B24C" />
          <stop offset="100%" stopColor="#FFF0C2" />
        </linearGradient>
        <linearGradient id="dc-side-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5C3A24" stopOpacity="0" />
          <stop offset="70%" stopColor="#5C3A24" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#3A2315" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id="dc-flame-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFD79A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFD79A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dc-ambient" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0%" stopColor="#C69C6D" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#C69C6D" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#C69C6D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dc-shadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#140C09" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#140C09" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dc-berry" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#9B4055" />
          <stop offset="60%" stopColor="#6E2233" />
          <stop offset="100%" stopColor="#4A1220" />
        </linearGradient>
        <linearGradient id="dc-pistachio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C3CE9B" />
          <stop offset="100%" stopColor="#8B9E63" />
        </linearGradient>
      </defs>

      {/* Ambient spotlight */}
      <ellipse cx="260" cy="300" rx="260" ry="250" fill="url(#dc-ambient)" className="cake-shimmer" />

      {/* Pedestal */}
      <motion.g style={{ opacity: plate.opacity, y: plate.y }}>
        <ellipse cx="260" cy="530" rx="74" ry="15" fill="url(#dc-gold)" opacity="0.85" />
        <path d="M246 484 h28 v42 h-28 z" fill={GOLD} opacity="0.95" />
        <ellipse cx="260" cy="474" rx="168" ry="31" fill={GOLD} />
        <ellipse cx="260" cy="469" rx="152" ry="25" fill="url(#dc-plate-top)" />
        <ellipse cx="260" cy="470" rx="112" ry="16" fill="rgba(26,16,12,0.16)" />
      </motion.g>
      <motion.ellipse
        cx="260"
        cy="468"
        rx="128"
        ry="20"
        fill="url(#dc-shadow)"
        style={{ opacity: plate.opacity }}
      />

      {/* Naked sponge & cream layers */}
      <motion.g style={{ opacity: sponge1.opacity, y: sponge1.y }}>
        <rect x="152" y="420" width="216" height="44" rx="6" fill={SPONGE} />
        <rect x="152" y="420" width="216" height="44" rx="6" fill="url(#dc-side-shade)" />
        <rect x="166" y="430" width="16" height="4" rx="2" fill="#B9895C" opacity="0.28" />
        <rect x="204" y="446" width="22" height="4" rx="2" fill="#B9895C" opacity="0.22" />
        <rect x="300" y="434" width="26" height="4" rx="2" fill="#B9895C" opacity="0.2" />
      </motion.g>

      <motion.g style={{ opacity: cream1.opacity, y: cream1.y }}>
        <path
          d="M147 406 h226 q4 0 4 6 q0 12 -8 12 h-218 q-8 0 -8 -12 q0 -6 4 -6 z"
          fill={CREAM}
        />
        <rect x="147" y="406" width="226" height="18" fill="url(#dc-side-shade)" />
        <path d="M156 408 q18 7 40 0 q18 -6 40 1 q20 6 44 0 q22 -6 42 1 q16 6 28 1" fill="none" stroke="#E2CFB2" strokeWidth="1.6" opacity="0.7" />
      </motion.g>

      <motion.g style={{ opacity: sponge2.opacity, y: sponge2.y }}>
        <rect x="149" y="356" width="222" height="48" rx="6" fill={SPONGE} />
        <rect x="149" y="356" width="222" height="48" rx="6" fill="url(#dc-side-shade)" />
        <rect x="190" y="370" width="24" height="4" rx="2" fill="#B9895C" opacity="0.24" />
        <rect x="262" y="384" width="18" height="4" rx="2" fill="#B9895C" opacity="0.26" />
        <rect x="316" y="366" width="22" height="4" rx="2" fill="#B9895C" opacity="0.2" />
      </motion.g>

      <motion.g style={{ opacity: cream2.opacity, y: cream2.y }}>
        <path
          d="M145 340 h230 q4 0 4 6 q0 12 -8 12 h-222 q-8 0 -8 -12 q0 -6 4 -6 z"
          fill={CREAM}
        />
        <rect x="145" y="340" width="230" height="18" fill="url(#dc-side-shade)" />
        <path d="M154 342 q20 8 42 0 q18 -6 42 1 q20 6 44 0 q22 -6 42 1 q16 6 28 1" fill="none" stroke="#E2CFB2" strokeWidth="1.6" opacity="0.7" />
      </motion.g>

      <motion.g style={{ opacity: sponge3.opacity, y: sponge3.y }}>
        <rect x="142" y="296" width="236" height="44" rx="6" fill={SPONGE} />
        <rect x="142" y="296" width="236" height="44" rx="6" fill="url(#dc-side-shade)" />
        <rect x="186" y="310" width="26" height="4" rx="2" fill="#B9895C" opacity="0.24" />
        <rect x="252" y="322" width="20" height="4" rx="2" fill="#B9895C" opacity="0.22" />
        <rect x="312" y="308" width="24" height="4" rx="2" fill="#B9895C" opacity="0.2" />
      </motion.g>

      <motion.ellipse
        cx="260"
        cy="296"
        rx="118"
        ry="21"
        fill="#EFD3AC"
        style={{ opacity: topFace.opacity, y: topFace.y }}
      />

      {/* Ivory frosting shell */}
      <motion.g style={{ opacity: shell.opacity, y: shell.y }}>
        <path
          d="M138 292 h244 l-10 160 q-1 12 -13 12 h-198 q-12 0 -13 -12 z"
          fill="url(#dc-shell)"
        />
        <path
          d="M318 292 h64 l-10 160 q-1 12 -13 12 h-58 z"
          fill="rgba(150,108,66,0.1)"
        />
        <path
          d="M176 300 q-4 80 -2 150"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.4"
        />
      </motion.g>

      <motion.ellipse
        cx="260"
        cy="292"
        rx="122"
        ry="23"
        fill="url(#dc-shell-top)"
        style={{ opacity: shellTop.opacity, y: shellTop.y }}
      />

      {/* Belgian ganache crown & drips */}
      <motion.g style={{ opacity: ganacheCap.opacity, y: ganacheCap.y }}>
        <ellipse cx="260" cy="291" rx="113" ry="19" fill={GANACHE} />
        <ellipse cx="228" cy="286" rx="44" ry="5.5" fill="#FFFFFF" opacity="0.14" />
      </motion.g>

      <motion.g style={{ opacity: drips.opacity, y: drips.y }} fill={GANACHE}>
        <rect x="150" y="284" width="20" height="40" rx="10" />
        <rect x="177" y="284" width="16" height="58" rx="8" />
        <rect x="202" y="284" width="22" height="30" rx="11" />
        <rect x="232" y="284" width="18" height="50" rx="9" />
        <rect x="286" y="284" width="19" height="34" rx="9.5" />
        <rect x="314" y="284" width="16" height="62" rx="8" />
        <rect x="342" y="284" width="22" height="38" rx="11" />
      </motion.g>

      {/* The D seal */}
      <motion.g style={{ opacity: seal.opacity, y: seal.y }}>
        <circle cx="260" cy="392" r="25" fill={GOLD} />
        <circle cx="260" cy="392" r="20.5" fill="none" stroke="#FFF6E4" strokeWidth="1.1" opacity="0.85" />
        <text
          x="260"
          y="401"
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          fill="#3A2416"
        >
          D
        </text>
      </motion.g>

      {/* Hand-piped rosettes */}
      {[
        { stage: rose1, x: 176, y: 286, r: 13 },
        { stage: rose2, x: 216, y: 278, r: 14 },
        { stage: rose3, x: 304, y: 278, r: 14 },
        { stage: rose4, x: 344, y: 286, r: 13 },
      ].map((rose, i) => (
        <g key={i} transform={`translate(${rose.x} ${rose.y})`}>
          <motion.g style={{ opacity: rose.stage.opacity, y: rose.stage.y }}>
            <circle r={rose.r} fill="url(#dc-rose)" />
            <path
              d={`M ${-rose.r * 0.62} 0 a ${rose.r * 0.62} ${rose.r * 0.62} 0 1 1 ${rose.r * 1.24} 0 a ${rose.r * 0.62} ${rose.r * 0.62} 0 1 1 ${-rose.r * 1.24} 0`}
              fill="none"
              stroke="#D8C2A2"
              strokeWidth="1.3"
              opacity="0.8"
            />
            <circle r={rose.r * 0.3} fill="#FFFFFF" opacity="0.85" />
          </motion.g>
        </g>
      ))}

      {/* Berries & foliage */}
      <motion.g style={{ opacity: berries.opacity, y: berries.y }}>
        <g transform="translate(238 280)">
          <circle r="7" fill="url(#dc-berry)" />
          <circle cx="-2.2" cy="-2.4" r="1.9" fill="#FFFFFF" opacity="0.5" />
          <path d="M0 -7 q5 -6 11 -3 q-4 4 -11 3 z" fill="url(#dc-pistachio)" />
        </g>
        <g transform="translate(322 270)">
          <circle r="7.5" fill="url(#dc-berry)" />
          <circle cx="-2.4" cy="-2.6" r="2" fill="#FFFFFF" opacity="0.5" />
          <path d="M0 -7.5 q6 -6 12 -3 q-5 4 -12 3 z" fill="url(#dc-pistachio)" />
        </g>
        <g transform="translate(196 268)">
          <circle r="6" fill="url(#dc-berry)" />
          <circle cx="-1.8" cy="-2" r="1.6" fill="#FFFFFF" opacity="0.45" />
        </g>
        <g transform="translate(288 286)">
          <circle r="5.5" fill="url(#dc-pistachio)" />
          <circle cx="-1.5" cy="-1.8" r="1.4" fill="#FFFFFF" opacity="0.4" />
        </g>
      </motion.g>

      {/* Gold leaf */}
      <motion.g style={{ opacity: goldLeaf.opacity, y: goldLeaf.y }}>
        {[
          { x: 160, y: 312, s: 1, r: -12 },
          { x: 356, y: 306, s: 0.85, r: 18 },
          { x: 214, y: 304, s: 0.7, r: 8 },
          { x: 332, y: 320, s: 0.9, r: -22 },
          { x: 252, y: 302, s: 0.6, r: 30 },
        ].map((leaf, i) => (
          <path
            key={i}
            d="M0 -6 L4.5 -1.5 L2.5 5 L-3 4.5 L-5 -1 Z"
            fill={GOLD}
            opacity={0.9}
            transform={`translate(${leaf.x} ${leaf.y}) scale(${leaf.s}) rotate(${leaf.r})`}
          />
        ))}
      </motion.g>

      {/* Candle */}
      <motion.g style={{ opacity: candle.opacity, y: candle.y }}>
        <rect x="254" y="222" width="11" height="70" rx="4" fill="url(#dc-candle)" />
        <rect x="254" y="240" width="11" height="5" fill={GOLD} opacity="0.85" />
        <rect x="254" y="262" width="11" height="5" fill={GOLD} opacity="0.85" />
        <line x1="259.5" y1="222" x2="259.5" y2="212" stroke="#3A2A22" strokeWidth="1.6" />
        <circle cx="259.5" cy="212" r="1.6" fill="#C08A3E" />
      </motion.g>

      <motion.g style={{ opacity: flame.opacity }}>
        <circle cx="259.5" cy="204" r="34" fill="url(#dc-flame-glow)" />
        <g className="flame-flicker">
          <path
            d="M259.5 182 C 270 194 272 203 265 210 C 262 214 257 214 254 210 C 247 203 249 194 259.5 182 Z"
            fill="url(#dc-flame)"
          />
          <path
            d="M259.5 195 C 264 201 265 205 261 209 C 259 211 256 206 256 203 C 256 200 258 198 259.5 195 Z"
            fill="#FFF6D8"
          />
        </g>
      </motion.g>

      {/* Finishing sparkles */}
      <motion.g style={{ opacity: sparkles.opacity }} fill={GOLD}>
        {[
          { x: 128, y: 246, s: 1 },
          { x: 392, y: 258, s: 0.8 },
          { x: 150, y: 372, s: 0.7 },
          { x: 378, y: 380, s: 0.9 },
          { x: 214, y: 196, s: 0.65 },
          { x: 336, y: 186, s: 0.75 },
        ].map((star, i) => (
          <path
            key={i}
            d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z"
            transform={`translate(${star.x} ${star.y}) scale(${star.s})`}
          />
        ))}
      </motion.g>
    </svg>
  );
}

export default memo(CakeAssembly);
