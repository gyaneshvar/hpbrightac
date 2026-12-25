import React from 'react';

const Paper = ({ viewBox, children }) => (
  <svg viewBox={viewBox} className="block h-auto w-full" stroke="#fffdf8" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Kite = () => (
  <Paper viewBox="0 0 100 200">
    <path d="M50 90 C 30 120 72 140 50 200" fill="none" stroke="#0d5c55" strokeWidth="1.5" />
    <path d="M50 4 L92 46 L50 100 L8 46 Z" className="fill-berry-500" />
    <path d="M50 4 L92 46 L50 46 Z M8 46 L50 46 L50 100 Z" className="fill-gold-300" />
    <path d="M40 132 l14 6 -14 7 Z M58 164 l-14 6 14 7 Z" className="fill-brand-400" />
  </Paper>
);

export const Blocks = () => (
  <Paper viewBox="0 0 120 170">
    <rect x="6" y="114" width="52" height="56" className="fill-brand-400" />
    <rect x="62" y="114" width="52" height="56" className="fill-gold-400" />
    <rect x="32" y="60" width="54" height="54" className="fill-berry-500" />
    <path d="M58 10 L90 60 L28 60 Z" className="fill-brand-600" />
    <circle cx="59" cy="87" r="13" className="fill-gold-100" />
    <path d="M32 126 l13 26 -26 0 Z" className="fill-cream-50" />
    <rect x="76" y="130" width="24" height="24" className="fill-cream-50" />
  </Paper>
);

export const Pencils = () => (
  <Paper viewBox="0 0 100 190">
    {[
      [4, 30, 'fill-gold-300'],
      [36, 6, 'fill-brand-500'],
      [68, 50, 'fill-berry-500'],
    ].map(([x, y, color]) => (
      <g key={x}>
        <path d={`M${x} ${y + 34} L${x + 14} ${y} L${x + 28} ${y + 34} Z`} className="fill-gold-100" />
        <path d={`M${x + 9} ${y + 12} L${x + 14} ${y} L${x + 19} ${y + 12} Z`} className="fill-brand-900" />
        <rect x={x} y={y + 34} width="28" height={156 - y} className={color} />
      </g>
    ))}
  </Paper>
);

export const OpenBook = () => (
  <Paper viewBox="0 0 120 170">
    <rect x="56" y="70" width="8" height="100" className="fill-brand-700" />
    <path d="M60 30 C 40 14 20 14 4 24 L4 96 C 20 86 40 86 60 100 C 80 86 100 86 116 96 L116 24 C 100 14 80 14 60 30 Z" className="fill-brand-600" />
    <path d="M60 36 C 44 24 26 22 12 30 L12 86 C 26 80 44 82 60 92 C 76 82 94 80 108 86 L108 30 C 94 22 76 24 60 36 Z" className="fill-cream-50" />
    <path d="M22 44 q14 -4 28 4 M22 58 q14 -4 28 4 M22 72 q14 -4 28 4 M70 48 q14 -8 28 -4 M70 62 q14 -8 28 -4" fill="none" stroke="#75c7bd" />
  </Paper>
);

export const Flask = () => (
  <Paper viewBox="0 0 100 180">
    <path d="M36 20 L64 20 L64 70 L94 164 Q 96 176 84 176 L16 176 Q 4 176 6 164 L36 70 Z" className="fill-brand-100" />
    <path d="M24 108 Q 40 98 52 108 T 76 108 L94 164 Q 96 176 84 176 L16 176 Q 4 176 6 164 Z" className="fill-berry-500" />
    <rect x="30" y="12" width="40" height="14" rx="4" className="fill-brand-700" />
    <circle cx="42" cy="134" r="7" className="fill-cream-50" />
    <circle cx="60" cy="152" r="5" className="fill-cream-50" />
    <circle cx="56" cy="86" r="5" className="fill-berry-500" />
  </Paper>
);

export const Atom = () => (
  <Paper viewBox="0 0 120 190">
    <rect x="56" y="100" width="8" height="90" className="fill-brand-700" />
    <circle cx="60" cy="60" r="56" className="fill-gold-100" />
    {[0, 60, 120].map((angle) => (
      <ellipse key={angle} cx="60" cy="60" rx="50" ry="18" fill="none" stroke="#0d5c55" strokeWidth="3.5" transform={`rotate(${angle} 60 60)`} />
    ))}
    <circle cx="60" cy="60" r="13" className="fill-gold-400" />
    <circle cx="110" cy="60" r="7" className="fill-berry-500" />
    <circle cx="35" cy="17" r="7" className="fill-brand-500" />
  </Paper>
);
