
export function deriveRecords(records, controls) {
  const { search, minVal, maxVal, sortField, sortDir, metricStats } = controls;

  let result = records.filter((r) => r.valid);

  if (minVal !== "" && !isNaN(minVal)) {
    result = result.filter((r) => r.metricValue >= parseFloat(minVal));
  }
  if (maxVal !== "" && !isNaN(maxVal)) {
    result = result.filter((r) => r.metricValue <= parseFloat(maxVal));
  }

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter((r) => r.city.toLowerCase().includes(q));
  }

  // Categorize using bounds from the FULL valid dataset (metricStats), not the
  // filtered subset — so a record's category stays stable regardless of
  // whatever search/filter is currently applied.
  const { min, max } = metricStats;
  const range = max - min || 1;

  result = result.map((r) => {
    const ratio = (r.metricValue - min) / range;
    const category = ratio < 0.33 ? "Low" : ratio < 0.66 ? "Medium" : "High";
    return { ...r, category };
  });

  result.sort((a, b) => {
    let cmp;
    if (sortField === "city") {
      cmp = a.city.localeCompare(b.city);
    } else {
      cmp = a.metricValue - b.metricValue;
    }
    return sortDir === "desc" ? -cmp : cmp;
  });

  return result;
}