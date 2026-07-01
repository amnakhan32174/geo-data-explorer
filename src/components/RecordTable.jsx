import { useState } from "react";

const CATEGORY_COLORS = { Low: "#0F766E", Medium: "#F59E0B", High: "#E11D48" };

export default function RecordTable({ records, invalidRecords }) {
  const [showInvalid, setShowInvalid] = useState(false);

  return (
    <div className="record-table-wrapper">
      <table className="record-table">
        <thead>
          <tr>
            <th>City</th><th>Lat</th><th>Lng</th><th>Metric</th><th>Value</th><th>Category</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.city}</td>
              <td className="mono">{r.lat.toFixed(4)}</td>
              <td className="mono">{r.lng.toFixed(4)}</td>
              <td>{r.metricName}</td>
              <td className="mono">{r.metricValue}</td>
              <td>
                <span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[r.category] }}>
                  {r.category}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {invalidRecords.length > 0 && (
        <div className="invalid-note">
          <button type="button" className="invalid-toggle" onClick={() => setShowInvalid((s) => !s)}>
            {invalidRecords.length} record{invalidRecords.length !== 1 ? "s" : ""} skipped due to missing/invalid data
            {showInvalid ? " ▲" : " ▼"}
          </button>
          {showInvalid && (
            <ul className="invalid-list">
              {invalidRecords.map((r) => (
                <li key={r.id}><strong>{r.city || "(unnamed)"}:</strong> {r.errors.join(", ")}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}