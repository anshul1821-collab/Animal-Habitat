import React from 'react';

const CONFETTI_SPECS = [
  { x: '18%', y: '34%', c: '#FACC15', r: '-22deg', d: '0.02s' },
  { x: '30%', y: '22%', c: '#FB7185', r: '18deg', d: '0.05s' },
  { x: '44%', y: '38%', c: '#38BDF8', r: '-35deg', d: '0.03s' },
  { x: '56%', y: '24%', c: '#34D399', r: '26deg', d: '0.06s' },
  { x: '70%', y: '36%', c: '#C084FC', r: '-14deg', d: '0.04s' },
  { x: '82%', y: '28%', c: '#F97316', r: '32deg', d: '0.02s' },
  { x: '24%', y: '68%', c: '#34D399', r: '20deg', d: '0.05s' },
  { x: '38%', y: '74%', c: '#FACC15', r: '-28deg', d: '0.03s' },
  { x: '62%', y: '72%', c: '#FB7185', r: '14deg', d: '0.04s' },
  { x: '76%', y: '64%', c: '#38BDF8', r: '-18deg', d: '0.06s' },
];

const LEAF_SPECS = [
  { a: '-18deg', tx: '-42vw', ty: '-26vh', s: 1.15, c: '#22C55E', d: '0.01s' },
  { a: '22deg', tx: '-36vw', ty: '28vh', s: 1.0, c: '#84CC16', d: '0.03s' },
  { a: '-62deg', tx: '40vw', ty: '-24vh', s: 1.2, c: '#16A34A', d: '0.02s' },
  { a: '48deg', tx: '38vw', ty: '26vh', s: 1.05, c: '#A3E635', d: '0.04s' },
  { a: '110deg', tx: '-20vw', ty: '-36vh', s: 0.9, c: '#FACC15', d: '0.05s' },
  { a: '-115deg', tx: '22vw', ty: '34vh', s: 0.95, c: '#FB923C', d: '0.04s' },
  { a: '14deg', tx: '-46vw', ty: '2vh', s: 1.1, c: '#4ADE80', d: '0.02s' },
  { a: '-35deg', tx: '45vw', ty: '4vh', s: 1.08, c: '#22C55E', d: '0.03s' },
];

/**
 * Lightweight GPU-accelerated scene transition overlay inspired by the animated preview video.
 * - 'cloud': Fluffy storybook clouds + confetti burst (Homepage -> Adventure Map)
 * - 'leaves': Golden sparkle swirl + flying woodland leaves (Adventure Map -> 3D Activity)
 */
export default function SceneTransition({ type = null }) {
  if (!type) return null;

  return (
    <div className={`scene-transition scene-transition-${type}`} aria-hidden="true">
      {type === 'cloud' ? (
        <>
          <div className="transition-cloud-puff puff-tl" />
          <div className="transition-cloud-puff puff-tr" />
          <div className="transition-cloud-puff puff-bl" />
          <div className="transition-cloud-puff puff-br" />
          <div className="transition-cloud-puff puff-center" />
          {CONFETTI_SPECS.map((cf, i) => (
            <span
              key={i}
              className="transition-confetti"
              style={{
                left: cf.x,
                top: cf.y,
                backgroundColor: cf.c,
                '--rot': cf.r,
                '--delay': cf.d,
              }}
            />
          ))}
        </>
      ) : (
        <>
          <div className="transition-magic-ring ring-outer" />
          <div className="transition-magic-ring ring-inner" />
          {LEAF_SPECS.map((lf, i) => (
            <span
              key={i}
              className="transition-leaf"
              style={{
                '--tx': lf.tx,
                '--ty': lf.ty,
                '--rot': lf.a,
                '--scale': lf.s,
                '--delay': lf.d,
                backgroundColor: lf.c,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}
