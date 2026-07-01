// Offsets records that share the exact same lat/lng slightly, in a small spiral,
// so overlapping markers on the map are all visible and clickable.

export function jitterDuplicates(records) {
  const seen = new Map(); // "lat,lng" -> count of times seen so far

  return records.map((r) => {
    const key = `${r.lat},${r.lng}`;
    const count = seen.get(key) || 0;
    seen.set(key, count + 1);

    if (count === 0) return r; // first record at this location stays put

    const angle = count * 2.4; // spread duplicates around in a loose spiral
    const radius = 0.03 * count;
    return {
      ...r,
      lat: r.lat + radius * Math.cos(angle),
      lng: r.lng + radius * Math.sin(angle),
    };
  });
}