import React from 'react';

/**
 * Handcrafted lightweight SVG mini-world emblems for each of the 6 Adventure Map islands.
 * Gives every destination a distinctive, joyful storybook identity for young children (ages 5–9).
 */
export function AdventureIslandArt({ id }) {
  switch (id) {
    case 'habitats':
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Warm Savanna Sun & Sky */}
          <circle cx="90" cy="24" r="14" fill="#FDE047" opacity="0.92" />
          <circle cx="90" cy="24" r="20" fill="#FEF08A" opacity="0.32" />
          {/* Rolling Savanna Hills */}
          <ellipse cx="42" cy="70" rx="44" ry="22" fill="#84CC16" />
          <ellipse cx="88" cy="72" rx="38" ry="20" fill="#65A30D" />
          {/* Umbrella Acacia Tree */}
          <path d="M28 62 Q29 44 27 36" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M28 45 L18 37 M28 43 L38 35" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="27" cy="32" rx="18" ry="6.5" fill="#4D7C0F" />
          <ellipse cx="32" cy="29" rx="12" ry="4.5" fill="#65A30D" />
          {/* Cute Smiling Lion Guide */}
          <g transform="translate(66 47)">
            <circle cx="0" cy="2" r="17" fill="#B45309" />
            <circle cx="-11" cy="-9" r="5" fill="#E39A32" />
            <circle cx="11" cy="-9" r="5" fill="#E39A32" />
            <circle cx="0" cy="3" r="12" fill="#F5B642" />
            <ellipse cx="0" cy="7" rx="7" ry="5" fill="#FEF3C7" />
            <circle cx="-4.5" cy="1" r="1.9" fill="#1E293B" className="svg-blink" />
            <circle cx="4.5" cy="1" r="1.9" fill="#1E293B" className="svg-blink" />
            <path d="M-3 5 L0 8 L3 5 Z" fill="#78350F" />
            <path d="M-3.5 9.2 Q0 11.8 3.5 9.2" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );

    case 'homes':
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Grassy Hollow Hills */}
          <ellipse cx="60" cy="72" rx="54" ry="20" fill="#4ADE80" />
          {/* Woodland Tree with Cozy Bird Nest */}
          <path d="M30 62 Q32 42 30 24" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="24" r="13" fill="#15803D" />
          <circle cx="38" cy="20" r="11" fill="#22C55E" />
          <circle cx="30" cy="12" r="10" fill="#4ADE80" />
          {/* Nest sitting cleanly on branch */}
          <path d="M30 42 L50 38" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M38 38 Q48 48 58 38 Z" fill="#B45309" />
          <ellipse cx="48" cy="38" rx="9.5" ry="3.5" fill="#92400E" />
          <circle cx="46" cy="35" r="3" fill="#7DD3FC" />
          <circle cx="51" cy="35.5" r="2.7" fill="#BAE6FD" />
          {/* Cozy Red-Roofed Wooden Kennel / Cottage */}
          <g transform="translate(76 48)">
            <rect x="-17" y="-2" width="34" height="24" rx="3" fill="#D97736" />
            <polygon points="-22,0 0,-18 22,0" fill="#DC2626" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
            <path d="M-7 22 L-7 10 Q0 2 7 10 L7 22 Z" fill="#451A03" />
            <rect x="-8" y="-5" width="16" height="5" rx="2" fill="#FEF3C7" />
          </g>
          {/* Cute Daisy */}
          <circle cx="19" cy="63" r="3.5" fill="#FFFFFF" />
          <circle cx="19" cy="63" r="1.6" fill="#FACC15" />
        </svg>
      );

    case 'food':
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Warm Orchard Backdrop */}
          <ellipse cx="60" cy="72" rx="52" ry="18" fill="#86EFAC" />
          {/* Woven Picnic Basket */}
          <path d="M22 48 Q60 12 98 48" stroke="#B45309" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M20 48 H100 L90 74 H30 Z" fill="#D97706" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 57 H92 M31 66 H89" stroke="#B45309" strokeWidth="2" />
          {/* Glossy Red Apple */}
          <g transform="translate(46 42)">
            <circle cx="0" cy="0" r="13" fill="#E11D48" />
            <circle cx="-4" cy="-4" r="3.5" fill="#FDA4AF" opacity="0.7" />
            <path d="M0 -12 Q2 -18 5 -19" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <ellipse cx="6" cy="-16" rx="5" ry="2.6" transform="rotate(-24 6 -16)" fill="#22C55E" />
          </g>
          {/* Curved Golden Banana */}
          <path d="M60 44 Q74 18 90 36 Q78 32 68 48 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          {/* Cute Carrot Top */}
          <path d="M72 44 L86 48 L76 58 Z" fill="#F97316" />
          <circle cx="68" cy="40" r="4" fill="#22C55E" />
          {/* Shiny Little Orange */}
          <circle cx="60" cy="47" r="9.5" fill="#F97316" />
          <circle cx="57" cy="44" r="2.2" fill="#FED7AA" opacity="0.75" />
        </svg>
      );

    case 'classification':
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Split Wild Pine Woods (left) vs Sunny Farm Meadow (right) */}
          <ellipse cx="38" cy="70" rx="34" ry="18" fill="#16A34A" />
          <ellipse cx="82" cy="70" rx="34" ry="18" fill="#84CC16" />
          {/* Pine Trees */}
          <rect x="23" y="48" width="5" height="16" fill="#78350F" />
          <polygon points="25.5,14 10,48 41,48" fill="#15803D" />
          <polygon points="25.5,10 14,34 37,34" fill="#22C55E" />
          {/* Cute Wild Fox Peek */}
          <g transform="translate(46 54)">
            <polygon points="-10,-2 -12,-14 -3,-8" fill="#EA580C" />
            <polygon points="10,-2 12,-14 3,-8" fill="#EA580C" />
            <ellipse cx="0" cy="1" rx="11" ry="9" fill="#EA580C" />
            <ellipse cx="0" cy="4" rx="8" ry="5" fill="#FFF7ED" />
            <circle cx="-3.5" cy="0" r="1.5" fill="#1E293B" className="svg-blink" />
            <circle cx="3.5" cy="0" r="1.5" fill="#1E293B" className="svg-blink" />
            <circle cx="0" cy="3.5" r="2" fill="#1E293B" />
          </g>
          {/* Red Barn & White Fence */}
          <g transform="translate(88 46)">
            <rect x="-15" y="0" width="30" height="22" rx="2" fill="#DC2626" />
            <polygon points="-19,2 0,-16 19,2" fill="#991B1B" />
            <rect x="-7" y="9" width="14" height="13" fill="#FEF3C7" stroke="#DC2626" strokeWidth="1.5" />
            <path d="M-7 9 L7 22 M7 9 L-7 22" stroke="#DC2626" strokeWidth="1.2" />
          </g>
          {/* Tiny White Divider Fence Post */}
          <rect x="61" y="56" width="3.5" height="15" rx="1" fill="#FEF3C7" />
        </svg>
      );

    case 'discover':
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Open Explorer's Field Journal */}
          <g transform="translate(60 48)">
            <path d="M-40 -14 Q-18 -20 0 -10 Q18 -20 40 -14 L40 20 Q18 14 0 24 Q-18 14 -40 20 Z" fill="#6366F1" stroke="#4338CA" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M-36 -11 Q-18 -16 -2 -8 L-2 19 Q-18 12 -36 16 Z" fill="#FFFDF9" />
            <path d="M36 -11 Q18 -16 2 -8 L2 19 Q18 12 36 16 Z" fill="#FEF9C3" />
            {/* Paw print illustration on left page */}
            <ellipse cx="-19" cy="6" rx="6" ry="5" fill="#10B981" />
            <circle cx="-24" cy="-2" r="2.2" fill="#10B981" />
            <circle cx="-19" cy="-4.5" r="2.3" fill="#10B981" />
            <circle cx="-14" cy="-2" r="2.2" fill="#10B981" />
            {/* Mini lines on right page */}
            <path d="M10 -1 H28 M10 5 H25 M10 11 H22" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Floating Magnifying Glass */}
          <g transform="translate(82 28) rotate(-28)">
            <rect x="11" y="-2.5" width="14" height="5" rx="2.5" fill="#78350F" />
            <circle cx="0" cy="0" r="12" fill="#E0F2FE" stroke="#0EA5E9" strokeWidth="3.5" opacity="0.95" />
            <path d="M-5 -4 Q-2 -7 2 -6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </g>
          {/* Cute sparkle */}
          <path d="M24 20 L26 26 L32 28 L26 30 L24 36 L22 30 L16 28 L22 26 Z" fill="#FDE047" />
        </svg>
      );

    case 'quiz':
    default:
      return (
        <svg viewBox="0 0 120 88" className="island-art-svg" aria-hidden="true">
          {/* Glowing Golden Trophy Crown & Stars */}
          <circle cx="60" cy="42" r="30" fill="#FEF08A" opacity="0.45" />
          <g transform="translate(60 46)">
            {/* Handles */}
            <path d="M-16 -12 C-28 -12 -28 6 -13 6" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M16 -12 C28 -12 28 6 13 6" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Cup Body */}
            <path d="M-17 -20 H17 L13 4 Q0 18 -13 4 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
            {/* Highlight & Stem */}
            <path d="M-10 -14 Q-10 -2 -5 4" stroke="#FEF9C3" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
            <rect x="-4" y="13" width="8" height="9" fill="#D97706" />
            <rect x="-14" y="21" width="28" height="7" rx="3" fill="#B45309" />
            {/* Star on Trophy */}
            <polygon points="0,-13 2.5,-7.5 8.5,-7 4,-3 5.5,3 0,-0.2 -5.5,3 -4,-3 -8.5,-7 -2.5,-7.5" fill="#FFFBEB" />
          </g>
          {/* Floating Adventure Stars */}
          <path d="M26 24 L28 29 L33 31 L28 33 L26 38 L24 33 L19 31 L24 29 Z" fill="#F59E0B" />
          <path d="M94 22 L96 27 L101 29 L96 31 L94 36 L92 31 L87 29 L92 27 Z" fill="#FB7185" />
          <circle cx="96" cy="52" r="3" fill="#38BDF8" />
          <circle cx="24" cy="54" r="2.6" fill="#A78BFA" />
        </svg>
      );
  }
}
