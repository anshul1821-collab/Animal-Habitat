import React from 'react';

/**
 * Rich circular & framed storybook mini-world SVG artwork for each of the 6 Adventure Map islands.
 * Matches the illustrated 3D diorama style of the Adventure Map design.
 */
export function AdventureIslandArt({ id, variant = 'circle' }) {
  const isRect = variant === 'rect';
  const viewBox = isRect ? '0 0 220 124' : '0 0 140 140';
  const cx = isRect ? 110 : 70;
  const cy = isRect ? 62 : 70;

  switch (id) {
    case 'discover':
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <radialGradient id={`discBg-${variant}`} cx="50%" cy="42%" r="62%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="65%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#4C1D95" />
            </radialGradient>
            <linearGradient id={`bookCover-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#discBg-${variant})`} />
          {/* Twinkling magic stars */}
          <path d={`M${cx - 42} ${cy - 32} l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z`} fill="#FDE047" />
          <path d={`M${cx + 42} ${cy - 28} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z`} fill="#FEF08A" />
          <circle cx={cx - 48} cy={cy + 8} r="2.6" fill="#DDD6FE" opacity="0.85" />
          <circle cx={cx + 50} cy={cy + 14} r="3" fill="#FDE68A" opacity="0.9" />
          <circle cx={cx - 12} cy={cy - 44} r="2.2" fill="#FFFFFF" opacity="0.85" />
          {/* Ground shadow */}
          <ellipse cx={cx} cy={cy + 34} rx="48" ry="10" fill="#2E1065" opacity="0.45" />
          {/* Open illustrated field guide */}
          <g transform={`translate(${cx} ${cy + 8})`}>
            <path
              d="M-46 -18 Q-20 -24 0 -12 Q20 -24 46 -18 L48 22 Q20 16 0 28 Q-20 16 -48 22 Z"
              fill={`url(#bookCover-${variant})`}
              stroke="#1E3A8A"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M-41 -15 Q-19 -20 -2 -9 L-2 20 Q-19 12 -42 16 Z" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="1" />
            <path d="M41 -15 Q19 -20 2 -9 L2 20 Q19 12 42 16 Z" fill="#FEFCE8" stroke="#E2E8F0" strokeWidth="1" />
            {/* Paw print on left page */}
            <g transform="translate(-22 2)" fill="#78350F" opacity="0.88">
              <ellipse cx="0" cy="4" rx="7.5" ry="6" />
              <circle cx="-8" cy="-4.5" r="2.8" />
              <circle cx="-3" cy="-8.5" r="3" />
              <circle cx="3" cy="-8.5" r="3" />
              <circle cx="8" cy="-4.5" r="2.8" />
            </g>
            {/* Friendly text lines on right page */}
            <path d="M10 -4 H33 M10 3 H30 M10 10 H26" stroke="#D97706" strokeWidth="2.8" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* Floating shiny magnifying glass */}
          <g transform={`translate(${cx + 24} ${cy - 18}) rotate(36)`}>
            <rect x="-3.5" y="16" width="7" height="22" rx="3.5" fill="#7C2D12" stroke="#451A03" strokeWidth="1.4" />
            <rect x="-3.5" y="14" width="7" height="5" rx="1.5" fill="#FBBF24" />
            <circle cx="0" cy="0" r="16" fill="#E0F2FE" fillOpacity="0.65" stroke="#64748B" strokeWidth="4.2" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M-7 -6 Q-2 -11 5 -8" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.92" />
          </g>
        </svg>
      );

    case 'habitats':
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <linearGradient id={`habSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="52%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#habSky-${variant})`} />
          {/* Warm Savanna Sun */}
          <circle cx={cx + 28} cy={cy - 28} r="20" fill="#FFFBEB" opacity="0.88" />
          <circle cx={cx + 28} cy={cy - 28} r="30" fill="#FEF08A" opacity="0.34" />
          {/* Rolling Golden Hills */}
          <ellipse cx={cx - 42} cy={cy + 36} rx="78" ry="32" fill="#D9B44A" />
          <ellipse cx={cx + 42} cy={cy + 40} rx="86" ry="30" fill="#C49A3B" />
          <ellipse cx={cx} cy={cy + 58} rx="92" ry="36" fill="#E6C66A" />
          {/* Iconic Umbrella Acacia Tree (left) */}
          <g transform={`translate(${cx - 34} ${cy + 26})`}>
            <path d="M0 0 Q3 -24 -2 -40" stroke="#6B4423" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <path d="M-1 -24 L-16 -36 M0 -27 L14 -38" stroke="#6B4423" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-2" cy="-42" rx="28" ry="9" fill="#65A30D" />
            <ellipse cx="6" cy="-46" rx="18" ry="6" fill="#84CC16" />
          </g>
          {/* Distant small acacia */}
          <g transform={`translate(${cx + 44} ${cy + 16}) scale(0.55)`}>
            <path d="M0 0 L-1 -24" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="0" cy="-26" rx="20" ry="6.5" fill="#7D8C32" />
          </g>
          {/* Cute Smiling Golden Lion */}
          <g transform={`translate(${cx + 8} ${cy + 14})`}>
            {/* Shadow */}
            <ellipse cx="0" cy="24" rx="22" ry="6" fill="#8B6A21" opacity="0.32" />
            {/* Swishing tail */}
            <path d="M16 14 Q30 16 29 0" stroke="#D99B34" strokeWidth="3.8" strokeLinecap="round" fill="none" />
            <circle cx="29" cy="-1" r="4.5" fill="#92400E" />
            {/* Body & sturdy paws */}
            <ellipse cx="2" cy="12" rx="18" ry="12" fill="#EAB347" />
            <rect x="-12" y="14" width="7" height="12" rx="3.5" fill="#EAB347" />
            <rect x="6" y="14" width="7" height="12" rx="3.5" fill="#EAB347" />
            {/* Fluffy mane */}
            <circle cx="-2" cy="-6" r="20" fill="#B45309" />
            <circle cx="-13" cy="-18" r="5.5" fill="#EAB347" stroke="#B45309" strokeWidth="2" />
            <circle cx="9" cy="-18" r="5.5" fill="#EAB347" stroke="#B45309" strokeWidth="2" />
            {/* Face */}
            <circle cx="-2" cy="-5" r="14" fill="#FBBF24" />
            <ellipse cx="-2" cy="0" rx="8.5" ry="6" fill="#FEF3C7" />
            <circle cx="-7" cy="-7" r="2.2" fill="#1E293B" className="svg-blink" />
            <circle cx="3" cy="-7" r="2.2" fill="#1E293B" className="svg-blink" />
            <circle cx="-6.3" cy="-7.8" r="0.8" fill="#FFFFFF" />
            <circle cx="3.7" cy="-7.8" r="0.8" fill="#FFFFFF" />
            <path d="M-5.5 -2.5 L-2 1 L1.5 -2.5 Z" fill="#78350F" />
            <path d="M-6 2.5 Q-2 6 2 2.5" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );

    case 'homes':
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <linearGradient id={`homeSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="56%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#E0F7FF" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#homeSky-${variant})`} />
          {/* Soft fluffy cloud */}
          <g fill="#FFFFFF" opacity="0.88">
            <circle cx={cx + 28} cy={cy - 34} r="12" />
            <circle cx={cx + 42} cy={cy - 31} r="10" />
            <circle cx={cx + 15} cy={cy - 30} r="9" />
          </g>
          {/* Sunny lawn hills */}
          <ellipse cx={cx - 28} cy={cy + 42} rx="86" ry="34" fill="#4ADE80" />
          <ellipse cx={cx + 32} cy={cy + 48} rx="84" ry="32" fill="#22C55E" />
          {/* Winding dirt path */}
          <path d={`M${cx - 6} ${cy + 58} Q${cx + 4} ${cy + 36} ${cx + 10} ${cy + 20}`} stroke="#E5C185" strokeWidth="18" fill="none" strokeLinecap="round" />
          {/* Wooden picket fence */}
          <g fill="#B45309" stroke="#78350F" strokeWidth="1.2">
            <rect x={cx - 56} y={cy + 14} width="6" height="24" rx="2" />
            <rect x={cx - 44} y={cy + 12} width="6" height="26" rx="2" />
            <rect x={cx + 34} y={cy + 12} width="6" height="26" rx="2" />
            <rect x={cx + 46} y={cy + 14} width="6" height="24" rx="2" />
            <rect x={cx - 58} y={cy + 20} width="24" height="4.5" rx="1.5" />
            <rect x={cx + 30} y={cy + 20} width="24" height="4.5" rx="1.5" />
          </g>
          {/* Lush garden oak tree (left) */}
          <g transform={`translate(${cx - 32} ${cy + 18})`}>
            <path d="M0 10 L-2 -24" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
            <circle cx="-14" cy="-30" r="18" fill="#15803D" />
            <circle cx="8" cy="-32" r="16" fill="#16A34A" />
            <circle cx="-3" cy="-42" r="17" fill="#22C55E" />
            <circle cx="-9" cy="-46" r="7" fill="#4ADE80" opacity="0.65" />
          </g>
          {/* Cozy Red-Roofed Wooden Kennel */}
          <g transform={`translate(${cx + 12} ${cy + 6})`}>
            <ellipse cx="0" cy="28" rx="28" ry="6" fill="#15803D" opacity="0.3" />
            <rect x="-22" y="-2" width="44" height="29" rx="3" fill="#D99B58" stroke="#78350F" strokeWidth="2.2" />
            <path d="M-20 8 H20 M-20 17 H20" stroke="#B47233" strokeWidth="1.4" opacity="0.7" />
            {/* Gable roof */}
            <polygon points="-28,0 0,-26 28,0" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.6" strokeLinejoin="round" />
            <polygon points="-19,-3 0,-21 19,-3" fill="#EF4444" opacity="0.5" />
            {/* Arch doorway */}
            <path d="M-9 27 L-9 10 Q0 -1 9 10 L9 27 Z" fill="#451A03" />
            <rect x="-11" y="25" width="22" height="5" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.4" />
          </g>
          {/* Cute daisy */}
          <circle cx={cx - 32} cy={cy + 42} r="4" fill="#FFFFFF" />
          <circle cx={cx - 32} cy={cy + 42} r="1.8" fill="#FACC15" />
        </svg>
      );

    case 'food':
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <linearGradient id={`foodBg-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="60%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#BBF7D0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#foodBg-${variant})`} />
          {/* Sunny meadow floor */}
          <ellipse cx={cx} cy={cy + 46} rx="98" ry="30" fill="#84CC16" />
          <ellipse cx={cx} cy={cy + 36} rx="48" ry="9" fill="#4D7C0F" opacity="0.3" />
          {/* Picnic basket handle */}
          <path
            d={`M${cx - 36} ${cy + 4} Q${cx} ${cy - 44} ${cx + 36} ${cy + 4}`}
            stroke="#A16207"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`M${cx - 36} ${cy + 4} Q${cx} ${cy - 44} ${cx + 36} ${cy + 4}`}
            stroke="#D97706"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Fruits peeking out */}
          {/* Banana */}
          <path d={`M${cx + 4} ${cy - 6} Q${cx + 18} ${cy - 34} ${cx + 34} ${cy - 12} Q${cx + 22} ${cy - 16} ${cx + 12} ${cy + 2} Z`} fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
          {/* Glossy Red Apple */}
          <g transform={`translate(${cx - 16} ${cy - 10})`}>
            <circle cx="0" cy="0" r="14" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
            <circle cx="-4.5" cy="-4.5" r="4" fill="#FCA5A5" opacity="0.7" />
            <path d="M0 -13 Q2 -20 6 -21" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <ellipse cx="7" cy="-17" rx="5.5" ry="2.8" transform="rotate(-24 7 -17)" fill="#22C55E" />
          </g>
          {/* Shiny Orange */}
          <circle cx={cx + 8} cy={cy - 2} r="12.5" fill="#F97316" stroke="#C2410C" strokeWidth="1.4" />
          <circle cx={cx + 4} cy={cy - 6} r="3.2" fill="#FED7AA" opacity="0.75" />
          {/* Tiny Purple Grapes / Berries */}
          <circle cx={cx - 4} cy={cy - 2} r="5" fill="#7E22CE" />
          <circle cx={cx + 2} cy={cy + 3} r="5" fill="#9333EA" />
          <circle cx={cx - 24} cy={cy + 3} r="5.5" fill="#EF4444" />
          {/* Woven Basket Body */}
          <g transform={`translate(${cx} ${cy + 18})`}>
            <path d="M-38 -16 H38 L29 22 H-29 Z" fill="#D99B52" stroke="#78350F" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="-42" y="-20" width="84" height="9" rx="4.5" fill="#C2813B" stroke="#78350F" strokeWidth="2.2" />
            {/* Basket weave pattern */}
            <path d="M-34 -3 H34 M-31 9 H31 M-20 -11 L-16 21 M0 -11 L0 21 M20 -11 L16 21" stroke="#92400E" strokeWidth="2" opacity="0.65" />
          </g>
          {/* Fallen berries & strawberry */}
          <circle cx={cx + 24} cy={cy + 40} r="4.5" fill="#7C3AED" />
          <path d={`M${cx + 34} ${cy + 34} Q${cx + 46} ${cy + 32} ${cx + 42} ${cy + 45} Q${cx + 30} ${cy + 48} ${cx + 34} ${cy + 34} Z`} fill="#E11D48" />
          <circle cx={cx + 36} cy={cy + 32} r="3.5" fill="#22C55E" />
        </svg>
      );

    case 'classification':
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <linearGradient id={`clsSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="68%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#E0F7FF" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#clsSky-${variant})`} />
          {/* Rolling split green meadow */}
          <ellipse cx={cx - 32} cy={cy + 42} rx="86" ry="34" fill="#16A34A" />
          <ellipse cx={cx + 34} cy={cy + 46} rx="86" ry="34" fill="#84CC16" />
          {/* Curved farm lane */}
          <path d={`M${cx - 8} ${cy + 58} Q${cx + 6} ${cy + 32} ${cx + 26} ${cy + 20}`} stroke="#E5C185" strokeWidth="14" fill="none" strokeLinecap="round" />
          {/* Wild Pine Trees (left) */}
          <g transform={`translate(${cx - 34} ${cy + 14})`}>
            <rect x="-3.5" y="4" width="7" height="16" fill="#78350F" />
            <polygon points="0,-32 -18,6 18,6" fill="#15803D" />
            <polygon points="0,-42 -14,-10 14,-10" fill="#22C55E" />
          </g>
          <g transform={`translate(${cx - 14} ${cy + 8}) scale(0.75)`}>
            <rect x="-3.5" y="4" width="7" height="14" fill="#78350F" />
            <polygon points="0,-32 -18,6 18,6" fill="#166534" />
            <polygon points="0,-42 -14,-10 14,-10" fill="#16A34A" />
          </g>
          {/* Classic Red Farm Barn (right) */}
          <g transform={`translate(${cx + 26} ${cy + 10})`}>
            <rect x="-22" y="-6" width="44" height="32" rx="2" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <polygon points="-28,-4 0,-30 28,-4" fill="#991B1B" stroke="#7F1D1D" strokeWidth="2" strokeLinejoin="round" />
            {/* White X Barn Door */}
            <rect x="-11" y="6" width="22" height="20" fill="#FEF3C7" stroke="#DC2626" strokeWidth="2" />
            <path d="M-11 6 L11 26 M11 6 L-11 26" stroke="#DC2626" strokeWidth="2" />
            {/* Hayloft window */}
            <rect x="-6" y="-14" width="12" height="9" fill="#FEF3C7" stroke="#7F1D1D" strokeWidth="1.5" />
          </g>
          {/* Cute Sitting Wild Fox (foreground left) */}
          <g transform={`translate(${cx - 16} ${cy + 22})`}>
            <ellipse cx="0" cy="18" rx="16" ry="5" fill="#15803D" opacity="0.3" />
            {/* Fluffy white-tipped tail */}
            <path d="M-10 14 Q-28 12 -22 -4 Q-10 -2 -6 10 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="1.2" />
            <path d="M-22 -4 Q-16 -2 -14 3 Q-19 5 -22 -4 Z" fill="#FFF7ED" />
            {/* Body */}
            <ellipse cx="0" cy="9" rx="11" ry="12" fill="#EA580C" />
            <ellipse cx="1" cy="10" rx="6.5" ry="9" fill="#FFF7ED" />
            {/* Head & big ears */}
            <polygon points="-12,-8 -14,-24 -3,-14" fill="#EA580C" stroke="#9A3412" strokeWidth="1.2" />
            <polygon points="12,-8 14,-24 3,-14" fill="#EA580C" stroke="#9A3412" strokeWidth="1.2" />
            <ellipse cx="0" cy="-6" rx="14" ry="11" fill="#F97316" />
            <path d="M-13 -4 Q0 5 13 -4 Q10 6 0 6 Q-10 6 -13 -4 Z" fill="#FFF7ED" />
            <circle cx="-5" cy="-8" r="2" fill="#1E293B" className="svg-blink" />
            <circle cx="5" cy="-8" r="2" fill="#1E293B" className="svg-blink" />
            <circle cx="0" cy="-2" r="2.4" fill="#1E293B" />
          </g>
        </svg>
      );

    case 'quiz':
    default:
      return (
        <svg viewBox={viewBox} className="island-art-svg" aria-hidden="true">
          <defs>
            <radialGradient id={`quizBg-${variant}`} cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="48%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#FDE047" />
            </radialGradient>
            <linearGradient id={`trophyGold-${variant}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width={isRect ? 220 : 140} height={isRect ? 124 : 140} fill={`url(#quizBg-${variant})`} />
          {/* Radiant sunburst glow */}
          <circle cx={cx} cy={cy - 4} r="44" fill="#FFFFFF" opacity="0.45" />
          {/* Confetti celebration ribbons */}
          <rect x={cx - 42} y={cy - 22} width="10" height="4" rx="2" fill="#FB7185" transform={`rotate(-32 ${cx - 42} ${cy - 22})`} />
          <rect x={cx + 34} y={cy - 26} width="10" height="4" rx="2" fill="#38BDF8" transform={`rotate(26 ${cx + 34} ${cy - 26})`} />
          <rect x={cx - 38} y={cy + 20} width="9" height="4" rx="2" fill="#A855F7" transform={`rotate(20 ${cx - 38} ${cy + 20})`} />
          <rect x={cx + 34} y={cy + 16} width="9" height="4" rx="2" fill="#22C55E" transform={`rotate(-28 ${cx + 34} ${cy + 16})`} />
          <path d={`M${cx - 32} ${cy - 34} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z`} fill="#F59E0B" />
          <path d={`M${cx + 36} ${cy - 6} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z`} fill="#FB7185" />
          {/* Shadow */}
          <ellipse cx={cx} cy={cy + 36} rx="28" ry="7" fill="#B45309" opacity="0.28" />
          {/* Big Glossy Golden Trophy Cup */}
          <g transform={`translate(${cx} ${cy + 4})`}>
            {/* Side handles */}
            <path d="M-21 -18 C-38 -18 -38 6 -16 6" stroke="#B45309" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M-21 -18 C-38 -18 -38 6 -16 6" stroke="#FBBF24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M21 -18 C38 -18 38 6 16 6" stroke="#B45309" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M21 -18 C38 -18 38 6 16 6" stroke="#FBBF24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {/* Cup body */}
            <path
              d="M-23 -28 H23 L18 5 Q0 24 -18 5 Z"
              fill={`url(#trophyGold-${variant})`}
              stroke="#92400E"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Rim */}
            <rect x="-25" y="-31" width="50" height="7" rx="3.5" fill="#FEF08A" stroke="#92400E" strokeWidth="2.2" />
            {/* Highlight sheen */}
            <path d="M-13 -20 Q-13 -4 -7 4" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.82" />
            {/* Star emblem */}
            <polygon
              points="0,-16 3.5,-8.5 11.5,-7.6 5.6,-2 7.2,6 0,1.8 -7.2,6 -5.6,-2 -11.5,-7.6 -3.5,-8.5"
              fill="#FFFBEB"
              stroke="#D97706"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Stem & base */}
            <rect x="-6" y="16" width="12" height="10" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="-18" y="25" width="36" height="9" rx="3.5" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          </g>
        </svg>
      );
  }
}
