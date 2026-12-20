import type { Tier, WarehouseLayout } from '@/types/layout';

export interface RackEntry {
  code: string;
  zoneNumber: string;
  zoneName: string;
  rowNumber: number;
  rackNumber: number;
  tiers: Tier[];
  length: number;
  depth: number;
  height: number;
}

interface RowEntry {
  rowNumber: number;
  racks: RackEntry[];
}

export interface ZoneEntry {
  zoneNumber: string;
  name: string;
  rows: RowEntry[];
}

export interface WarehouseTotals {
  rows: number;
  racks: number;
  tiers: number;
}

export interface WarehouseModel {
  zones: ZoneEntry[];
  racks: Map<string, RackEntry>;
  totals: WarehouseTotals;
}

function rackCode(zoneNumber: string, rowNumber: number, rackNumber: number) {
  return `${zoneNumber}-${rowNumber}-${rackNumber}`;
}

const byNumber = <T>(get: (item: T) => number) => (a: T, b: T) => get(a) - get(b);

export function buildWarehouse(layout: WarehouseLayout): WarehouseModel {
  const racks = new Map<string, RackEntry>();
  const totals: WarehouseTotals = { rows: 0, racks: 0, tiers: 0 };

  const zones = layout.zones.map<ZoneEntry>((zone) => ({
    zoneNumber: zone.zoneNumber,
    name: zone.name,
    rows: [...zone.rows].sort(byNumber((r) => r.rowNumber)).map<RowEntry>((row) => {
      totals.rows += 1;
      return {
        rowNumber: row.rowNumber,
        racks: [...row.racks].sort(byNumber((r) => r.rackNumber)).map<RackEntry>((rack) => {
          const tiers = [...rack.tiers].sort(byNumber((t) => t.tierNumber));
          const entry: RackEntry = {
            code: rackCode(zone.zoneNumber, row.rowNumber, rack.rackNumber),
            zoneNumber: zone.zoneNumber,
            zoneName: zone.name,
            rowNumber: row.rowNumber,
            rackNumber: rack.rackNumber,
            tiers,
            length: Math.max(0, ...tiers.map((t) => t.cellLength)),
            depth: Math.max(0, ...tiers.map((t) => t.cellDepth)),
            height: tiers.reduce((sum, t) => sum + t.cellHeight, 0),
          };
          totals.racks += 1;
          totals.tiers += tiers.length;
          racks.set(entry.code, entry);
          return entry;
        }),
      };
    }),
  }));

  return { zones, racks, totals };
}

const LOOKALIKES: Record<string, string> = {
  А: 'A',
  В: 'B',
  Е: 'E',
  К: 'K',
  М: 'M',
  Н: 'H',
  О: 'O',
  Р: 'P',
  С: 'C',
  Т: 'T',
  Х: 'X',
};

function normalizeZone(value: string) {
  return value
    .trim()
    .toUpperCase()
    .replace(/[АВЕКМНОРСТХ]/g, (ch) => LOOKALIKES[ch] ?? ch);
}

type RackSearchResult = { status: 'found'; rack: RackEntry } | { status: 'invalid' } | { status: 'not-found'; code: string };

export function findRack(query: string, model: WarehouseModel): RackSearchResult {
  const match = query.trim().match(/^([^\s\-–—]+)\s*[-–—\s]\s*(\d+)\s*[-–—\s]\s*(\d+)$/);
  if (!match) return { status: 'invalid' };
  const zone = normalizeZone(match[1]);
  const row = Number(match[2]);
  const rack = Number(match[3]);
  for (const entry of model.racks.values()) {
    if (normalizeZone(entry.zoneNumber) === zone && entry.rowNumber === row && entry.rackNumber === rack) {
      return { status: 'found', rack: entry };
    }
  }
  return { status: 'not-found', code: `${zone}-${row}-${rack}` };
}
