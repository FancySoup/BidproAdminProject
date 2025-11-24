import React from "react";
import PropTypes from "prop-types";
import { Roster } from "../PilotRoster/PilotRoster";

export const QueryResults = ({ isActive }) => {
  const filteredRoster = Roster.filter((pilot) => pilot.active === isActive);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-6">
          <div className="row text-secondary">
            <div className="col-auto text-black bg-grey rounded mb-2">
              {isActive ? "Active Pilots" : "Inactive Pilots"}
            </div>
          </div>
        </div>
      </div>

      <div className="row text-secondary fw-bold small mb-1">
        <div className="col-5">Name</div>
        <div className="col-2">Age</div>
        <div className="col-2">Status</div>
        <div className="col-3">Years</div>
      </div>

      {filteredRoster.map((pilot, index) => (
        <div
          key={index}
          className={`row py-1 ${index % 2 === 0 ? "bg-dim" : ""}`}
        >
          <div className="col-5">{pilot.name}</div>
          <div className="col-2">{pilot.age}</div>
          <div className="col-2">{pilot.active ? "Active" : "Inactive"}</div>
          <div className="col-3">{pilot.yearsActive}</div>
        </div>
      ))}
    </div>
  );
};

QueryResults.propTypes = {
  isActive: PropTypes.bool.isRequired,
};
