import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

// View Component that displays the Pilot Roster

export const Roster = [
  { name: "Alex Morgan", age: 45, active: true, yearsActive: 18 },
  { name: "Brooke Chen", age: 34, active: true, yearsActive: 9 },
  { name: "Carlos Rivera", age: 52, active: false, yearsActive: 24 },
  { name: "Dana Cooper", age: 39, active: true, yearsActive: 12 },
  { name: "Ethan Wright", age: 58, active: false, yearsActive: 30 },
  { name: "Farrah Lopez", age: 41, active: true, yearsActive: 15 },
  { name: "Gianna Patel", age: 29, active: true, yearsActive: 6 },
  { name: "Hector Gomez", age: 47, active: false, yearsActive: 20 },
  { name: "Ivy Nakamura", age: 36, active: true, yearsActive: 10 },
  { name: "Jamal Thompson", age: 50, active: false, yearsActive: 22 },
];

export const PilotRoster = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-6 border  rounded">
            <div className="row">
              <div className="col text-bold bg-grey pt-1">
                <h3 className="fs-5">Pilot Roster</h3>
              </div>
            </div>
            <div className="row text-secondary">
              <div className="col-4">Name</div>
              <div className="col-1">Age</div>
              <div className="col-2">Status</div>
              <div className="col-4">Years Active</div>
            </div>
            <div className="row">
              {Roster.map((pilot, index) => (
                <div
                  key={index}
                  className={`col-12 text-dark ${index % 2 === 0 ? "bg-dim" : ""}`}
                >
                  <div className="row">
                    <div className="col-4">{pilot.name}</div>
                    <div className="col-1">{pilot.age}</div>
                    <div className="col-2">
                      {pilot.active ? "Active" : "Inactive"}
                    </div>
                    <div className="col-4">{pilot.yearsActive}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

PilotRoster.propTypes = {
  Roster: PropTypes.array,
};
