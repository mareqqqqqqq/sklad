import { BEAM_HEIGHT, BEAM_THICKNESS, DECK_THICKNESS, POST, type SceneRack } from './sceneLayout';

export const SHARED = -1;

export interface Part {
  rack: number;
  position: [number, number, number];
  scale: [number, number, number];
}

interface RackParts {
  posts: Part[];
  beams: Part[];
  decks: Part[];
  hits: Part[];
}

function groupByRow(racks: SceneRack[]) {
  const rows = new Map<number, number[]>();
  racks.forEach((rack, index) => {
    const row = rows.get(rack.row);
    if (row) row.push(index);
    else rows.set(rack.row, [index]);
  });
  return [...rows.values()];
}

export function buildParts(racks: SceneRack[]): RackParts {
  const parts: RackParts = { posts: [], beams: [], decks: [], hits: [] };

  for (const row of groupByRow(racks)) {
    const posts = row.map((index) => racks[index].x - racks[index].length / 2);
    const last = racks[row[row.length - 1]];
    posts.push(last.x + last.length / 2);
    posts[0] += POST / 2;
    posts[posts.length - 1] -= POST / 2;

    posts.forEach((postX, i) => {
      const neighbours = [racks[row[i - 1]], racks[row[i]]].filter((rack): rack is SceneRack => rack !== undefined);
      const height = Math.max(...neighbours.map((rack) => rack.height));
      const depth = Math.max(...neighbours.map((rack) => rack.depth));
      const z = neighbours[0].z;
      for (const side of [-1, 1]) {
        parts.posts.push({
          rack: SHARED,
          position: [postX, height / 2, z + side * (depth / 2 - POST / 2)],
          scale: [POST, height, POST],
        });
      }
    });

    row.forEach((index, i) => {
      const rack = racks[index];
      const start = posts[i] + POST / 2;
      const end = posts[i + 1] - POST / 2;
      const centerX = (start + end) / 2;
      const beamLength = Math.max(end - start, 0.01);
      const beamZ = rack.depth / 2 - BEAM_THICKNESS / 2;

      for (const level of rack.levels) {
        for (const side of [-1, 1]) {
          parts.beams.push({
            rack: index,
            position: [centerX, level - BEAM_HEIGHT / 2, rack.z + side * beamZ],
            scale: [beamLength, BEAM_HEIGHT, BEAM_THICKNESS],
          });
        }
        parts.decks.push({
          rack: index,
          position: [centerX, level - DECK_THICKNESS / 2, rack.z],
          scale: [beamLength, DECK_THICKNESS, Math.max(rack.depth - BEAM_THICKNESS * 2, 0.01)],
        });
      }

      parts.hits.push({
        rack: index,
        position: [rack.x, rack.height / 2, rack.z],
        scale: [rack.length, Math.max(rack.height, 0.1), rack.depth],
      });
    });
  }

  return parts;
}
