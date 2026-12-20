import type { ZoneEntry } from '../model';

const AISLE_GAP = 2.4;
export const POST = 0.06;
export const BEAM_HEIGHT = 0.1;
export const BEAM_THICKNESS = 0.05;
export const DECK_THICKNESS = 0.025;

const toMeters = (mm: number) => mm / 1000;

export interface SceneRack {
  code: string;
  row: number;
  x: number;
  z: number;
  length: number;
  depth: number;
  height: number;
  levels: number[];
}

interface SceneRow {
  rowNumber: number;
  x: number;
  z: number;
}

export interface SceneLayout {
  racks: SceneRack[];
  rows: SceneRow[];
  width: number;
  length: number;
  height: number;
}

export function placeZone(zone: ZoneEntry): SceneLayout {
  const racks: SceneRack[] = [];
  const rows: SceneRow[] = [];
  let z = 0;
  let width = 0;
  let height = 0;

  zone.rows.forEach((row, index) => {
    if (index > 0) z += AISLE_GAP;
    const rowDepth = Math.max(0, ...row.racks.map((rack) => toMeters(rack.depth)));
    let x = 0;
    for (const rack of row.racks) {
      const length = toMeters(rack.length);
      const levels: number[] = [];
      let top = 0;
      for (const tier of rack.tiers) {
        top += toMeters(tier.cellHeight);
        levels.push(top);
      }
      racks.push({ code: rack.code, row: index, x: x + length / 2, z: z + rowDepth / 2, length, depth: toMeters(rack.depth), height: top, levels });
      x += length;
      height = Math.max(height, top);
    }
    rows.push({ rowNumber: row.rowNumber, x: 0, z: z + rowDepth / 2 });
    width = Math.max(width, x);
    z += rowDepth;
  });

  const offsetX = width / 2;
  const offsetZ = z / 2;
  for (const rack of racks) {
    rack.x -= offsetX;
    rack.z -= offsetZ;
  }
  for (const row of rows) {
    row.x -= offsetX;
    row.z -= offsetZ;
  }

  return { racks, rows, width, length: z, height };
}
