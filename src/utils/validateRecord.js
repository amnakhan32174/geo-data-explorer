// Validates and normalizes a single raw record (from CSV, JSON, or the manual form).
// Never throws — always returns a record object, marking it invalid instead of crashing.

export function validateRecord(raw, index = 0) {
  const errors = [];

  const city = (raw.city ?? raw.City ?? raw.cityName ?? raw["City Name"] ?? "").toString().trim();
  if (!city) errors.push("Missing city name");

  const lat = parseFloat(raw.lat ?? raw.latitude ?? raw.Latitude);
  const lng = parseFloat(raw.lng ?? raw.lon ?? raw.longitude ?? raw.Longitude);

  if (isNaN(lat) || lat < -90 || lat > 90) {
    errors.push(`Invalid latitude: "${raw.lat ?? raw.latitude}"`);
  }
  if (isNaN(lng) || lng < -180 || lng > 180) {
    errors.push(`Invalid longitude: "${raw.lng ?? raw.longitude}"`);
  }

  // Find the "extra numeric field" - any field that isn't city/lat/lng and is a number
  const reservedKeys = ["city", "city name", "cityname", "lat", "latitude", "lng", "lon", "longitude"];
  let metricName = null;
  let metricValue = null;

  for (const key of Object.keys(raw)) {
    if (reservedKeys.includes(key.toLowerCase())) continue;
    const val = parseFloat(raw[key]);
    if (!isNaN(val)) {
      metricName = key;
      metricValue = val;
      break;
    }
  }

  if (metricName === null) {
    errors.push("Missing at least one additional numeric field");
  }

  return {
    id: `rec-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
    city: city || "(unknown)",
    lat: isNaN(lat) ? null : lat,
    lng: isNaN(lng) ? null : lng,
    metricName: metricName || "value",
    metricValue: metricValue ?? 0,
    valid: errors.length === 0,
    errors,
  };
}