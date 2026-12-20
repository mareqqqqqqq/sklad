export interface Tier {
  tierNumber: number;
  cellLength: number;
  cellDepth: number;
  cellHeight: number;
  cellLoadCapacity: number;
}

export interface Rack {
  rackNumber: number;
  tiers: Tier[];
}

export interface Row {
  rowNumber: number;
  racks: Rack[];
}

export interface Zone {
  zoneNumber: string;
  name: string;
  rows: Row[];
}

export interface WarehouseLayout {
  zones: Zone[];
}
