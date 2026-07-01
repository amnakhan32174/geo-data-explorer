import { useMemo, useState } from "react";
import "leaflet/dist/leaflet.css";
import FileUpload from "./components/FileUpload";
import ManualEntryForm from "./components/ManualEntryForm";
import ControlsBar from "./components/ControlsBar";
import RecordTable from "./components/RecordTable";
import MapView from "./components/MapView";
import EmptyState from "./components/EmptyState";
import StatsBar from "./components/StatsBar";
import { deriveRecords } from "./utils/deriveRecords";
import { jitterDuplicates } from "./utils/jitterDuplicates";
import "./App.css";

export default function App() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [minVal, setMinVal] = useState("");
  const [maxVal, setMaxVal] = useState("");
  const [sortField, setSortField] = useState("city");
  const [sortDir, setSortDir] = useState("asc");

  function handleImport(newRecords) {
    setRecords((prev) => [...prev, ...newRecords]);
  }

  function handleAddOne(record) {
    setRecords((prev) => [...prev, record]);
  }

  function clearFilters() {
    setSearch("");
    setMinVal("");
    setMaxVal("");
  }

  // Computed once from the full dataset — feeds both category bands and
  // marker sizing, so both stay stable and correctly scaled regardless of
  // what's currently filtered/searched.
  const metricStats = useMemo(() => {
    const values = records.filter((r) => r.valid).map((r) => r.metricValue);
    if (!values.length) return { min: 0, max: 0 };
    return { min: Math.min(...values), max: Math.max(...values) };
  }, [records]);

  const processed = useMemo(
    () => deriveRecords(records, { search, minVal, maxVal, sortField, sortDir, metricStats }),
    [records, search, minVal, maxVal, sortField, sortDir, metricStats]
  );

  const mapRecords = useMemo(() => jitterDuplicates(processed), [processed]);
  const invalidRecords = useMemo(() => records.filter((r) => !r.valid), [records]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Geo Data Explorer</h1>
        <p>Upload location data, explore it, and view it on the map.</p>
      </header>

      <section className="import-section">
        <FileUpload onImport={handleImport} />
        <ManualEntryForm onAdd={handleAddOne} />
      </section>

      {records.length > 0 && (
        <>
          <StatsBar
            total={records.length}
            valid={records.length - invalidRecords.length}
            invalid={invalidRecords.length}
          />
          <ControlsBar
            search={search} setSearch={setSearch}
            minVal={minVal} setMinVal={setMinVal}
            maxVal={maxVal} setMaxVal={setMaxVal}
            sortField={sortField} setSortField={setSortField}
            sortDir={sortDir} setSortDir={setSortDir}
            onClear={clearFilters}
            resultCount={processed.length}
          />
        </>
      )}

      {processed.length === 0 ? (
        <EmptyState hasRecords={records.length > 0} />
      ) : (
        <div className="content-grid">
          <MapView records={mapRecords} metricStats={metricStats} />
          <RecordTable records={processed} invalidRecords={invalidRecords} />
        </div>
      )}
    </div>
  );
}