import React from 'react';
import { FlavourProfile } from '../types';

interface FlavourSpiderProps {
  flavour: FlavourProfile;
  language: 'en' | 'zh';
  size?: number;
}

const AXES: { key: keyof FlavourProfile; en: string; zh: string }[] = [
  { key: 'sour',       en: 'Sour',       zh: '酸' },
  { key: 'sweet',      en: 'Sweet',      zh: '甜' },
  { key: 'bitter',     en: 'Bitter',     zh: '苦' },
  { key: 'fruity',     en: 'Fruity',     zh: '果香' },
  { key: 'herbal',     en: 'Herbal',     zh: '草本' },
  { key: 'refreshing', en: 'Refreshing', zh: '清爽' },
  { key: 'complex',    en: 'Complex',    zh: '層次' },
];

export default function FlavourSpider({ flavour, language, size = 220 }: FlavourSpiderProps) {
  const isZh = language === 'zh';
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.36;
  const labelRadius = size * 0.46;

  const pointFor = (value: number, index: number, r: number) => {
    const angle = (Math.PI * 2 * index) / AXES.length - Math.PI / 2;
    return {
      x: cx + r * value * Math.cos(angle),
      y: cy + r * value * Math.sin(angle),
    };
  };

  const polygonPoints = AXES.map((axis, i) => {
    const p = pointFor(flavour[axis.key], i, radius);
    return `${p.x},${p.y}`;
  }).join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      {/* Grid rings */}
      {[0.33, 0.66, 1].map((ring) => (
        <polygon
          key={ring}
          points={AXES.map((_, i) => {
            const p = pointFor(1, i, radius * ring);
            return `${p.x},${p.y}`;
          }).join(' ')}
          fill="none"
          stroke="#92400E"
          strokeOpacity={ring === 1 ? 0.35 : 0.15}
          strokeWidth={1}
        />
      ))}

      {/* Spokes */}
      {AXES.map((_, i) => {
        const p = pointFor(1, i, radius);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="#92400E"
            strokeOpacity={0.15}
            strokeWidth={1}
          />
        );
      })}

      {/* Flavour polygon */}
      <polygon
        points={polygonPoints}
        fill="#B45309"
        fillOpacity={0.25}
        stroke="#B45309"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Vertex dots */}
      {AXES.map((axis, i) => {
        const p = pointFor(flavour[axis.key], i, radius);
        return <circle key={axis.key} cx={p.x} cy={p.y} r={2.5} fill="#78350F" />;
      })}

      {/* Axis labels */}
      {AXES.map((axis, i) => {
        const p = pointFor(1, i, labelRadius);
        return (
          <text
            key={axis.key}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-amber-900"
            fontSize={size * 0.045}
            fontWeight={600}
          >
            {isZh ? axis.zh : axis.en}
          </text>
        );
      })}
    </svg>
  );
}
