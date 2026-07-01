export default function StatsBar({ total, valid, invalid }) {
  return (
    <div className="stats-bar">
      <div className="stat">
        <span className="stat-value">{total}</span>
        <span className="stat-label">Total records</span>
      </div>
      <div className="stat">
        <span className="stat-value stat-valid">{valid}</span>
        <span className="stat-label">Valid</span>
      </div>
      {invalid > 0 && (
        <div className="stat">
          <span className="stat-value stat-invalid">{invalid}</span>
          <span className="stat-label">Skipped</span>
        </div>
      )}
    </div>
  );
}