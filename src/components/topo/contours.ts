import { contours } from "d3-contour";
import { geoPath } from "d3-geo";
import { makeTerrain, type SheetLayout, FEET_MAX, INTERVAL, INDEX_EVERY } from "./terrain";

export type Level = { feet: number; index: boolean; d: string };

/** Build-time contour linework and woodland fields for one sheet layout. */
export function buildSheet(layout: SheetLayout) {
  const { elevation, woodland } = makeTerrain(layout);
  const { cols, rows, width, height } = layout;
  const elev = new Float64Array(cols * rows);
  const wood = new Float64Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1);
      const v = j / (rows - 1);
      elev[j * cols + i] = elevation(u, v);
      wood[j * cols + i] = woodland(u, v);
    }
  }
  const sx = width / (cols - 1);
  const sy = height / (rows - 1);
  const path = geoPath(null).digits(0);
  const scale = (g: { type: "MultiPolygon"; coordinates: number[][][][] }) => ({
    ...g,
    coordinates: g.coordinates.map((poly) =>
      poly.map((ring) => ring.map(([x, y]) => [(x - 0.5) * sx, (y - 0.5) * sy]))
    ),
  });

  const thresholds: number[] = [];
  for (let f = INTERVAL; f < FEET_MAX; f += INTERVAL) thresholds.push(f);
  const gen = contours().size([cols, rows]).thresholds(thresholds);
  const levels: Level[] = gen(Array.from(elev)).map((c) => ({
    feet: c.value,
    index: (c.value / INTERVAL) % INDEX_EVERY === 0,
    d: path(scale(c as never)) ?? "",
  })).filter((l) => l.d.length > 0);

  // Water: the ground below the shoreline. contours() returns the area ABOVE
  // a threshold, so pair it with the sheet rectangle under an even-odd fill.
  const shore = contours().size([cols, rows]).thresholds([INTERVAL * 1.4])(Array.from(elev))[0];
  const shoreD = path(scale(shore as never)) ?? "";
  const waterD = `M0 0H${width}V${height}H0Z${shoreD}`;
  // Woodland tint: dense areas of the vegetation field.
  const woodGen = contours().size([cols, rows]).thresholds([0.02]);
  const woodD = path(scale(woodGen(Array.from(wood))[0] as never)) ?? "";

  return { levels, waterD, shoreD, woodD };
}
