import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  return (
    <div className="d-flex gap-3">
      <input
        type="text"
        className="form-control"
        placeholder="Search movies..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={() => onSearch(input)}
      >
        Search
      </button>
    </div>
  );
}
