'use client';

import React from 'react';
import PonentinoFloorPlan, { type PonentinoTableId } from './PonentinoFloorPlan';
import PonentinoOutdoorFloorPlan, { type PonentinoOutdoorTableId } from './PonentinoOutdoorFloorPlan';
import type { FloorArea } from '../lib/floorPlan';

interface InteractiveFloorPlanProps {
  selectedTable: string | null;
  onSelectionChange: (tableId: string | null) => void;
  area?: FloorArea;
  isNumbered?: boolean;
}

/**
 * Adapter around the standalone Ponentino floor plan modules. Keeps the existing
 * string-based API (selectedTable / onSelectionChange) used across the app
 * while delegating rendering to the reference-accurate indoor or outdoor plan.
 */
export default function InteractiveFloorPlan({
  selectedTable,
  onSelectionChange,
  area = 'indoor'
}: InteractiveFloorPlanProps) {
  if (area === 'outdoor') {
    return (
      <PonentinoOutdoorFloorPlan
        selectedTable={(selectedTable as PonentinoOutdoorTableId | null) ?? null}
        onSelectionChange={(table) => onSelectionChange(table)}
      />
    );
  }

  return (
    <PonentinoFloorPlan
      selectedTable={(selectedTable as PonentinoTableId | null) ?? null}
      onSelectionChange={(table) => onSelectionChange(table)}
    />
  );
}
