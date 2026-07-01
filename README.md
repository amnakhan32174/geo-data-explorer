# Geo Data Explorer

A lightweight React tool for analysts who receive location-based datasets from different sources. Upload a file (or type records in by hand), search/filter/sort/categorize them, and see the results plotted live on an interactive map.

Built for the "Interactive Geo Data Explorer" take-home assessment.

---

## Features

- **Import data two ways**
  - Upload a `.csv` or `.json` file (drag-and-drop or click-to-browse)
  - Add records manually through a form
- **Robust validation** — invalid or incomplete records (missing city, out-of-range coordinates, no numeric field) are never dropped silently or allowed to crash the app; they're flagged and listed with the specific reason
- **Data operations, all working together**
  - Search by city name
  - Filter by a numeric min/max range
  - Sort alphabetically (city) or numerically (metric value), ascending/descending
  - Auto-categorize each record into Low / Medium / High based on where its value falls in the full dataset's range
- **Interactive map** (Leaflet + OpenStreetMap, no API key required)
  - Marker color reflects category, marker size scales with the metric value
  - Click a marker to see full record details in a popup
  - Map updates immediately as search/filter/sort change
  - Records sharing identical coordinates are nudged apart slightly so every marker stays visible and clickable
- **Handles edge cases gracefully**
  - Empty dataset (no data imported yet)
  - No results for the current search/filter
  - Invalid coordinates
  - Duplicate locations
- **Responsive UI** — map/table stack on narrow screens instead of overflowing

---

## Tech stack

| Tool                                        | Purpose                  |
| ------------------------------------------- | ------------------------ |
| React                                       | UI / component structure |
| react-leaflet + Leaflet                     | Interactive map          |
| PapaParse                                   | CSV parsing              |
| Vite (or Create React App — see note below) | Build tooling            |

No backend — this is intentionally a fully client-side app. All parsing, validation, and data operations happen in the browser; nothing is sent to a server.

---

## Project structure

```
src/
├── App.jsx                     # Top-level state, wires everything together
├── App.css                     # All styling
├── components/
│   ├── FileUpload.jsx          # Drag-and-drop / click-to-browse file import
│   ├── ManualEntryForm.jsx     # Manual record entry form
│   ├── ControlsBar.jsx         # Search, filter, sort UI
│   ├── RecordTable.jsx         # Tabular view + invalid-record list
│   ├── MapView.jsx             # Leaflet map, markers, popups, legend
│   ├── StatsBar.jsx            # Total / valid / skipped counts
│   └── EmptyState.jsx          # Empty-dataset and no-results messaging
└── utils/
    ├── parseFile.js            # Reads a File object → validated records
    ├── validateRecord.js       # Validates + normalizes a single raw record
    ├── deriveRecords.js        # Filter → search → categorize → sort pipeline
    └── jitterDuplicates.js     # Nudges overlapping map markers apart
```

---

## Setup instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node)

### Install and run

```bash
# 1. Install dependencies
npm install react react-dom leaflet react-leaflet papaparse

# 2. Start the dev server
npm run dev
```

Then open the URL shown in the terminal (typically `http://localhost:5173` for Vite, or `http://localhost:3000` for Create React App).

> **Note:** if this project was scaffolded with Vite, `npm run dev` is correct. If it was scaffolded with Create React App, use `npm start` instead. Check `package.json` → `scripts` to confirm which one applies.

### Build for production

```bash
npm run build
```

---

## How to use it

1. **Import data** — drag a CSV/JSON file onto the upload panel, or click "+ Add record manually" to type one in.
2. **Explore** — use the search box, min/max filter, and sort dropdown at the top of the results. They combine — e.g. you can search _and_ filter _and_ sort at the same time.
3. **Inspect on the map** — click any marker to see its full details. Marker size and color are driven by the record's numeric value and its auto-assigned category.
4. **Check skipped records** — if any rows failed validation, a "records skipped" note appears; click it to see exactly why each one was skipped.

---

## Sample data

Two sample files are included for testing:

- `sample-data.csv`
- `sample-data.json`

Both intentionally include:

- A row with an out-of-range latitude (`InvalidCity`, latitude 999 — invalid, since latitude must be between -90 and 90)
- Two rows sharing identical coordinates (Karachi appears twice with the same lat/lng but different population values, to demonstrate marker de-duplication on the map)

---

## Design notes / decisions worth knowing

- **Validation never throws.** Every record — whether from a file or the manual form — passes through the same `validateRecord()` function, which always returns a record object tagged `valid: true/false` rather than throwing an error. This means one bad row can never crash an import.
- **Category labels are stable.** Low/Medium/High bucket boundaries are calculated from the _entire_ valid dataset's min/max, not from whatever's currently filtered/searched — so a city's category doesn't flicker as you type in the search box.
- **Duplicate coordinates are only adjusted visually on the map.** The table always shows each record's real, unmodified coordinates; only the map markers are nudged apart so overlapping pins stay clickable.
- **No backend.** All processing is client-side. This was a deliberate scope decision — the brief marks backend implementation as optional, and nothing in this tool requires server-side persistence, authentication, or heavy processing.

## Known limitations / possible future improvements

- Data doesn't persist across a page refresh (no `localStorage` yet) — each session starts fresh
- Category is displayed but not currently filterable as its own control
- A coordinate of exactly `(0, 0)` is treated as a valid location, even though in some real-world datasets it can signal missing data defaulted to zero
- Large datasets (tens of thousands of rows) would benefit from table virtualization and map marker clustering
#
