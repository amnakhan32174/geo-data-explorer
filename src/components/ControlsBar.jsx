export default function ControlsBar({
  search, setSearch,
  minVal, setMinVal,
  maxVal, setMaxVal,
  sortField, setSortField,
  sortDir, setSortDir,
  onClear,
  resultCount,
}) {
  return (
    <div className="controls-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Search by city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="range-filter">
        <input
          type="number"
          placeholder="Min value"
          value={minVal}
          onChange={(e) => setMinVal(e.target.value)}
        />
        <span>–</span>
        <input
          type="number"
          placeholder="Max value"
          value={maxVal}
          onChange={(e) => setMaxVal(e.target.value)}
        />
      </div>

      <select value={sortField} onChange={(e) => setSortField(e.target.value)}>
        <option value="city">Sort: City name</option>
        <option value="metricValue">Sort: Value</option>
      </select>

      <button
        type="button"
        className="sort-dir-btn"
        onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
        title="Toggle sort direction"
      >
        {sortDir === "asc" ? "↑ Asc" : "↓ Desc"}
      </button>

      <button type="button" className="clear-btn" onClick={onClear}>
        Clear filters
      </button>

      <span className="result-count">{resultCount} result{resultCount !== 1 ? "s" : ""}</span>
    </div>
  );
}