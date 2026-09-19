/* Design reminder: same warm paper, muted-blue tables and harvest-gold selection as the indoor plan; geometry traced from the outdoor reference drawing. */
'use client';

import { useState } from 'react';
import './ponentino-floor-plan.css';

export type PonentinoOutdoorTableId =
  | '71' | '72' | '73' | '74' | '75'
  | '76' | '76A' | '77' | '77A'
  | '78' | '78A' | '81' | '82';

type Seat = { x: number; y: number; w: number; h: number; rotation?: number; bench?: boolean };

type OutdoorTableDefinition =
  | { id: PonentinoOutdoorTableId; shape: 'round'; cx: number; cy: number; r: number; seats: Seat[] }
  | { id: PonentinoOutdoorTableId; shape: 'oval'; cx: number; cy: number; rx: number; ry: number; seats: Seat[] }
  | { id: PonentinoOutdoorTableId; shape: 'square'; x: number; y: number; w: number; h: number; seats: Seat[] };

// Coordinates are in the reference drawing's pixel space (1024 x 373) and scaled in the SVG group below.
const OUTDOOR_TABLES: OutdoorTableDefinition[] = [
  { id: '71', shape: 'oval', cx: 90, cy: 266, rx: 19, ry: 25, seats: [
    { x: 46, y: 209, w: 32, h: 26, rotation: -22 }, { x: 96, y: 213, w: 32, h: 26, rotation: 15 },
    { x: 32, y: 264, w: 20, h: 76, rotation: 32, bench: true },
  ] },
  { id: '72', shape: 'oval', cx: 240, cy: 250, rx: 50, ry: 30, seats: [
    { x: 194, y: 192, w: 32, h: 26, rotation: -15 }, { x: 250, y: 190, w: 32, h: 26, rotation: -15 },
    { x: 194, y: 280, w: 32, h: 26, rotation: -15 }, { x: 250, y: 278, w: 32, h: 26, rotation: -15 },
  ] },
  { id: '73', shape: 'round', cx: 402, cy: 317, r: 17, seats: [
    { x: 322, y: 288, w: 78, h: 22, rotation: -32, bench: true },
  ] },
  { id: '74', shape: 'round', cx: 404, cy: 233, r: 15, seats: [
    { x: 424, y: 212, w: 80, h: 22, rotation: 21, bench: true },
  ] },
  { id: '75', shape: 'round', cx: 555, cy: 283, r: 26, seats: [
    { x: 519, y: 223, w: 32, h: 26 }, { x: 560, y: 223, w: 32, h: 26 },
    { x: 513, y: 318, w: 84, h: 20, bench: true },
  ] },
  { id: '76', shape: 'square', x: 665, y: 255, w: 50, h: 55, seats: [
    { x: 672, y: 224, w: 34, h: 24 }, { x: 672, y: 317, w: 34, h: 24 },
  ] },
  { id: '76A', shape: 'square', x: 715, y: 255, w: 50, h: 55, seats: [
    { x: 722, y: 224, w: 34, h: 24 }, { x: 722, y: 317, w: 34, h: 24 },
  ] },
  { id: '77', shape: 'square', x: 778, y: 255, w: 50, h: 55, seats: [
    { x: 785, y: 224, w: 34, h: 24 }, { x: 785, y: 317, w: 34, h: 24 },
  ] },
  { id: '77A', shape: 'square', x: 828, y: 255, w: 50, h: 55, seats: [
    { x: 835, y: 224, w: 34, h: 24 }, { x: 835, y: 317, w: 34, h: 24 },
  ] },
  { id: '81', shape: 'square', x: 590, y: 80, w: 55, h: 75, seats: [
    { x: 553, y: 80, w: 25, h: 75, bench: true }, { x: 656, y: 80, w: 25, h: 75, bench: true },
  ] },
  { id: '82', shape: 'square', x: 728, y: 80, w: 55, h: 75, seats: [
    { x: 691, y: 80, w: 25, h: 75, bench: true }, { x: 794, y: 80, w: 25, h: 75, bench: true },
  ] },
  { id: '78A', shape: 'round', cx: 931, cy: 164, r: 25, seats: [
    { x: 915, y: 94, w: 32, h: 26 }, { x: 973, y: 120, w: 24, h: 84, bench: true },
  ] },
  { id: '78', shape: 'round', cx: 931, cy: 242, r: 25, seats: [
    { x: 915, y: 285, w: 32, h: 26 }, { x: 973, y: 208, w: 24, h: 84, bench: true },
  ] },
];

const OUTDOOR_TABLE_IDS = OUTDOOR_TABLES.map((t) => t.id);

type Props = {
  selectedTable?: PonentinoOutdoorTableId | null;
  onSelectionChange?: (table: PonentinoOutdoorTableId | null) => void;
  className?: string;
};

function tableCenter(table: OutdoorTableDefinition) {
  return table.shape === 'square'
    ? { cx: table.x + table.w / 2, cy: table.y + table.h / 2 }
    : { cx: table.cx, cy: table.cy };
}

function OutdoorTableUnit({ table, selected, onSelect }: { table: OutdoorTableDefinition; selected: boolean; onSelect: () => void }) {
  const { cx, cy } = tableCenter(table);
  const hitRadius = table.shape === 'round' ? table.r + 12 : table.shape === 'oval' ? table.rx + 12 : Math.max(table.w, table.h) / 2 + 8;

  return (
    <g
      id={`table-${table.id}`}
      data-table={table.id}
      data-selected={selected ? 'true' : 'false'}
      role="button"
      tabIndex={0}
      aria-label={`${selected ? 'Deselect' : 'Select'} table ${table.id}`}
      aria-selected={selected}
      className="table-unit"
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      {table.seats.map((seat, index) => (
        <rect
          key={index}
          className={seat.bench ? 'table-bench' : 'table-chair'}
          x={seat.x}
          y={seat.y}
          width={seat.w}
          height={seat.h}
          rx={4}
          transform={seat.rotation ? `rotate(${seat.rotation} ${seat.x + seat.w / 2} ${seat.y + seat.h / 2})` : undefined}
        />
      ))}
      <circle className="table-hit-area" cx={cx} cy={cy} r={hitRadius} />
      {table.shape === 'round' && <circle className="table-surface" cx={table.cx} cy={table.cy} r={table.r} filter="url(#outdoor-table-shadow)" />}
      {table.shape === 'oval' && <ellipse className="table-surface" cx={table.cx} cy={table.cy} rx={table.rx} ry={table.ry} filter="url(#outdoor-table-shadow)" />}
      {table.shape === 'square' && <rect className="table-surface" x={table.x} y={table.y} width={table.w} height={table.h} rx={3} filter="url(#outdoor-table-shadow)" />}
      <text className="table-label" x={cx} y={cy + 5} textAnchor="middle">{table.id}</text>
    </g>
  );
}

export default function PonentinoOutdoorFloorPlan({ selectedTable, onSelectionChange, className = '' }: Props) {
  const [internalSelection, setInternalSelection] = useState<PonentinoOutdoorTableId | null>(null);
  const activeTable = selectedTable === undefined ? internalSelection : selectedTable;

  const selectTable = (id: PonentinoOutdoorTableId) => {
    const next = activeTable === id ? null : id;
    if (selectedTable === undefined) setInternalSelection(next);
    onSelectionChange?.(next);
  };

  return (
    <div className={`ponentino-floorplan floorplan-frame ${className}`}>
      <svg
        className="floorplan-svg"
        viewBox="0 0 1200 540"
        role="img"
        aria-labelledby="outdoor-floorplan-title outdoor-floorplan-description"
        onClick={() => {
          if (selectedTable === undefined) setInternalSelection(null);
          onSelectionChange?.(null);
        }}
      >
        <title id="outdoor-floorplan-title">Ponentino outdoor interactive floor plan</title>
        <desc id="outdoor-floorplan-description">Select any numbered terrace table. The selected table is highlighted in yellow.</desc>

        <defs>
          <linearGradient id="outdoor-paper-wash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fffdf7" />
            <stop offset="1" stopColor="#f8f1df" />
          </linearGradient>
          <filter id="outdoor-table-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#3d3a34" floodOpacity=".17" />
          </filter>
        </defs>

        <rect x="1" y="1" width="1198" height="538" rx="12" fill="url(#outdoor-paper-wash)" stroke="#b4a983" strokeWidth="2" />
        <rect x="10" y="10" width="1180" height="520" rx="8" fill="none" stroke="#d9cfb2" />

        <g aria-hidden="true" className="autumn-sprig" transform="translate(32 26) scale(.8)">
          <path d="M0 120 C28 78 48 43 102 10" fill="none" stroke="#7f654e" strokeWidth="2" />
          <ellipse cx="28" cy="82" rx="10" ry="21" transform="rotate(45 28 82)" fill="#c46e43" />
          <ellipse cx="54" cy="52" rx="9" ry="19" transform="rotate(48 54 52)" fill="#d4a23f" />
          <ellipse cx="83" cy="27" rx="10" ry="21" transform="rotate(66 83 27)" fill="#71815d" />
          <circle cx="52" cy="20" r="5" fill="#a95e3d" /><circle cx="63" cy="14" r="4" fill="#a95e3d" />
        </g>

        <text x="600" y="66" textAnchor="middle" className="venue-title">Ponentino - Outdoor</text>
        <line x1="412" y1="92" x2="522" y2="92" className="gold-rule" />
        <path d="M540 92 Q600 114 660 92 Q600 104 540 92Z" fill="#d6c392" opacity=".85" />
        <line x1="680" y1="92" x2="790" y2="92" className="gold-rule" />

        <g transform="translate(44 118) scale(1.09)">
          <g aria-hidden="true" className="architecture">
            <path d="M8 190 L522 40 H1008 V348 H8 Z" fill="#fffdf7" fillOpacity=".55" />
            <text x="760" y="30" textAnchor="middle" className="zone-label" style={{ fontSize: 22 }}>Terrace</text>
          </g>

          <g>
            {OUTDOOR_TABLES.map((table) => (
              <OutdoorTableUnit key={table.id} table={table} selected={activeTable === table.id} onSelect={() => selectTable(table.id)} />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}

export { OUTDOOR_TABLES, OUTDOOR_TABLE_IDS };
