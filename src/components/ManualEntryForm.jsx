import { useState } from "react";
import { validateRecord } from "../utils/validateRecord";

export default function ManualEntryForm({ onAdd }) {
  const [form, setForm] = useState({
    city: "",
    lat: "",
    lng: "",
    metricName: "Population",
    metricValue: "",
  });
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState([]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const raw = {
      city: form.city,
      lat: form.lat,
      lng: form.lng,
      [form.metricName || "value"]: form.metricValue,
    };
    const record = validateRecord(raw, Date.now());

    if (!record.valid) {
      setErrors(record.errors);
      return; // don't add, don't reset — let the user correct the fields
    }

    setErrors([]);
    onAdd(record);
    setForm((f) => ({ ...f, city: "", lat: "", lng: "", metricValue: "" }));
  }

  return (
    <div className="manual-entry">
      <button type="button" className="toggle-btn" onClick={() => setOpen((o) => !o)}>
        {open ? "Hide manual entry" : "+ Add record manually"}
      </button>

      {open && (
        <form onSubmit={handleSubmit} className="entry-form">
          <input placeholder="City name" value={form.city} onChange={(e) => update("city", e.target.value)} required />
          <input placeholder="Latitude" type="number" step="any" value={form.lat} onChange={(e) => update("lat", e.target.value)} required />
          <input placeholder="Longitude" type="number" step="any" value={form.lng} onChange={(e) => update("lng", e.target.value)} required />
          <input placeholder="Field name (e.g. Population)" value={form.metricName} onChange={(e) => update("metricName", e.target.value)} required />
          <input placeholder="Value" type="number" step="any" value={form.metricValue} onChange={(e) => update("metricValue", e.target.value)} required />
          <button type="submit">Add record</button>
        </form>
      )}

      {errors.length > 0 && (
        <ul className="form-errors">
          {errors.map((err, i) => <li key={i}>{err}</li>)}
        </ul>
      )}
    </div>
  );
}