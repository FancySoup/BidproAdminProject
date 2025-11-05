import React, { useState } from "react";
import PropTypes from "prop-types";

// View Component that displays the Pilot Roster

export const QuaryInput = ({ onQuery }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = (value || "").trim().toLowerCase();
    if (v !== "active" && v !== "inactive") {
      setError('Unsupported query. Use "active" or "inactive".');
      return;
    }
    setError("");
    onQuery(v === "active");
  };

  const handleClear = () => {
    setValue("");
    setError("");
  };

  return (
      <div className="form-group">
        <form onSubmit={handleSubmit}>
          <div>
            <h3 className="fs-5">Query Pilots (Active/Inactive)</h3>
          </div>
          <div className="mt-1">
            <input
              type="text"
              placeholder="Active"
              className="form-control"
              name="status"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "query-error" : undefined}
            />
            {error && (
              <div id="query-error" className="text-danger small" role="alert">
                {error}
              </div>
            )}
          </div>
          <div className="mt-1">
            <button type="submit" className="btn btn-primary">
              Display
            </button>
            <button
              type="button"
              className="btn btn-danger ms-2"
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
  );
};

QuaryInput.propTypes = {
  onQuery: PropTypes.func,
};

QuaryInput.defaultProps = {
  onQuery: () => {},
};
