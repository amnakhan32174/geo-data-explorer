import Papa from "papaparse";
import { validateRecord } from "./validateRecord";

// Reads a File object (from an <input type="file">) and returns
// a Promise that resolves to an array of validated records.
export function parseFile(file) {
  return new Promise((resolve, reject) => {
    const isJSON = file.name.toLowerCase().endsWith(".json");
    const isCSV = file.name.toLowerCase().endsWith(".csv");

    if (!isJSON && !isCSV) {
      reject(new Error("Unsupported file type. Please upload a .csv or .json file."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the file."));

    if (isCSV) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const records = results.data.map((row, i) => validateRecord(row, i));
          resolve(records);
        },
        error: (err) => reject(err),
      });
    } else {
      reader.onload = () => {
        try {
          const raw = JSON.parse(reader.result);
          const rows = Array.isArray(raw) ? raw : [raw]; // handle single-object JSON too
          const records = rows.map((row, i) => validateRecord(row, i));
          resolve(records);
        } catch {
          reject(new Error("Invalid JSON file — could not parse it."));
        }
      };
      reader.readAsText(file);
    }
  });
}