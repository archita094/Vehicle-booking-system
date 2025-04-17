import React, { useState } from "react";

export default function DateRangeFilter({ onFilter }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const handleFilter = () => {
    onFilter(start, end);
  };

  return (
    <div className="flex items-center gap-4 mb-4">
      <input
        type="date"
        value={start}
        onChange={e => setStart(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2"
      />
      <input
        type="date"
        value={end}
        onChange={e => setEnd(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2"
      />
      <button
        onClick={handleFilter}
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
      >
        Filter
      </button>
    </div>
  );
}
