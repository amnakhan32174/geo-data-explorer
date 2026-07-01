import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";

const CATEGORY_COLORS = { Low: "#0F766E", Medium: "#F59E0B", High: "#E11D48" };

export default function MapView({ records, metricStats }) {
  const center = records.length ? [records[0].lat, records[0].lng] : [20, 0];
  const zoom = records.length ? 4 : 2;

  const { min, max } = metricStats;
  const range = max - min || 1;

  function radiusFor(value) {
    const ratio = (value - min) / range;
    return 6 + ratio * 14; // 6px–20px, scaled to this dataset's own range
  }

  return (
    <div className="map-wrapper">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true} className="map-container">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {records.map((r) => (
          <CircleMarker
            key={r.id}
            center={[r.lat, r.lng]}
            radius={radiusFor(r.metricValue)}
            pathOptions={{
              color: CATEGORY_COLORS[r.category],
              fillColor: CATEGORY_COLORS[r.category],
              fillOpacity: 0.7,
            }}
          >
            <Popup>
              <strong>{r.city}</strong><br />
              {r.metricName}: {r.metricValue}<br />
              Category: {r.category}<br />
              <span className="mono">{r.lat.toFixed(4)}, {r.lng.toFixed(4)}</span>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      <div className="map-legend">
        {Object.entries(CATEGORY_COLORS).map(([label, color]) => (
          <div key={label} className="legend-item">
            <span className="legend-swatch" style={{ backgroundColor: color }} />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}