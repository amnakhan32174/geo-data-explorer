import { useRef, useState } from "react";
import { parseFile } from "../utils/parseFile";

// onImport receives the array of validated records once parsing finishes.
export default function FileUpload({ onImport }) {
  const inputRef = useRef(null);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState(null);

  async function handleFile(file) {
    if (!file) return;
    setError(null);
    setFileName(file.name);
    try {
      const records = await parseFile(file);
      onImport(records);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleChange(e) {
    handleFile(e.target.files[0]);
  }

  function handleDrop(e) {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  }

  return (
    <div className="upload-panel">
      <div
        className="dropzone"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <p>Drag & drop a CSV or JSON file here, or click to browse</p>
        {fileName && <p className="filename">Loaded: {fileName}</p>}
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.json"
          onChange={handleChange}
          hidden
        />
      </div>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}