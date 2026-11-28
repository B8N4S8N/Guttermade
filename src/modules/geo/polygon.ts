export type GeoJsonPolygon = {
  type: string;
  coordinates: number[][][] | number[][][][];
};

export type LngLat = {
  longitude: number;
  latitude: number;
};

function outerRing(geojson: GeoJsonPolygon): number[][] {
  if (geojson.type === "Polygon") {
    return geojson.coordinates[0] as number[][];
  }
  if (geojson.type === "MultiPolygon") {
    return (geojson.coordinates[0] as number[][][])[0];
  }
  throw new Error("A recorded boundary must be a polygon.");
}

function openRing(ring: number[][]): number[][] {
  if (ring.length < 4) {
    throw new Error("A recorded boundary is incomplete.");
  }
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] === last[0] && first[1] === last[1]) {
    return ring.slice(0, -1);
  }
  return ring;
}

export function polygonCentroid(geojson: GeoJsonPolygon): LngLat {
  const ring = openRing(outerRing(geojson));
  const totals = ring.reduce(
    (sum, point) => ({
      longitude: sum.longitude + point[0],
      latitude: sum.latitude + point[1],
    }),
    { longitude: 0, latitude: 0 },
  );
  return {
    longitude: totals.longitude / ring.length,
    latitude: totals.latitude / ring.length,
  };
}

/** Ray cast against the outer ring. Holes are not used in this phase. */
export function pointInPolygon(point: LngLat, geojson: GeoJsonPolygon): boolean {
  const ring = openRing(outerRing(geojson));
  let inside = false;
  for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
    const current = ring[index];
    const earlier = ring[previous];
    const crosses =
      current[1] > point.latitude !== earlier[1] > point.latitude &&
      point.longitude <
        ((earlier[0] - current[0]) * (point.latitude - current[1])) /
          (earlier[1] - current[1]) +
          current[0];
    if (crosses) {
      inside = !inside;
    }
  }
  return inside;
}
