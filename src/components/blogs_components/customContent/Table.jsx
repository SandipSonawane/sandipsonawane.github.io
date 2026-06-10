import React, { useState } from "react";
import PropTypes from "prop-types";

const Table = ({ header, data, showSearch = true }) => {
  const [filters, setFilters] = useState(header.map(() => "")); // Initialize filters for each column

  // Filter data based on search inputs
  const filteredData = data.filter((row) =>
    row.every((cell, index) => {
      // Return true for empty cells or if filters are disabled, or if it matches
      const cellContent = typeof cell === "string" ? cell : String(cell);
      return cellContent.toLowerCase().includes(filters[index].toLowerCase());
    })
  );

  const handleFilterChange = (index, value) => {
    const newFilters = [...filters];
    newFilters[index] = value;
    setFilters(newFilters);
  };

  return (
    <div className="overflow-x-auto mb-5 mt-1">
      <table className="w-full border-collapse border border-base-300 text-sm text-left">
        <thead className="bg-base-200">
          <tr>
            {header.map((col, index) => (
              <th
                key={index}
                className="sticky top-0 bg-base-300 px-4 py-2 border border-base-300"
              >
                <div className="flex flex-col items-start">
                  <span className="font-bold">{col}</span>
                  {showSearch && (
                    <div className="relative mt-2 w-full">
                      <input
                        type="text"
                        placeholder={``}
                        value={filters[index]}
                        onChange={(e) =>
                          handleFilterChange(index, e.target.value)
                        }
                        className="w-full pl-10 pr-2 py-1 text-sm border border-base-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-base-100"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-base-content/50"
                        fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 19a8 8 0 100-16 8 8 0 000 16zm4.293-4.293l5.414 5.414"
                      />
                    </svg>
                  </div>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowIndex % 2 === 0 ? "bg-base-200" : "bg-base-100"}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-2 border border-base-300 hover:bg-base-300"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

Table.propTypes = {
  header: PropTypes.arrayOf(PropTypes.string).isRequired,
  data: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
  showSearch: PropTypes.bool,
};

export default Table;
