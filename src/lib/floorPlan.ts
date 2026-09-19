import { TABLES } from '../components/PonentinoFloorPlan';
import { OUTDOOR_TABLE_IDS } from '../components/PonentinoOutdoorFloorPlan';

export type FloorArea = 'indoor' | 'outdoor';

const INDOOR_IDS = new Set<string>(TABLES.map((t) => t.id));
const OUTDOOR_IDS = new Set<string>(OUTDOOR_TABLE_IDS);

/** Returns which floor plan a table belongs to, or null for unknown ids (e.g. 'Unknown'). */
export function getTableArea(tableId: string | null | undefined): FloorArea | null {
  if (!tableId) return null;
  if (INDOOR_IDS.has(tableId)) return 'indoor';
  if (OUTDOOR_IDS.has(tableId)) return 'outdoor';
  return null;
}
