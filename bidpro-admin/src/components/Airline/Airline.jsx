import React from "react";
import PropTypes from "prop-types";
// View component that Displays administration header and subtext

export const Airline = () => {
  return (
    <>
    <div className="container px-4">
      <div className="row">
        <div className="col-6 ">
          <h2>American Airlines</h2>
          <p>
            View the monthly bit data, import history & download statistics.
          </p>
          <button class="btn btn-outline-dark ">View</button>
        </div>
        <div className="col-6">
          <h2>Alaska Airlines</h2>
          <p>
            View the monthly bit data, import history & download statistics.
          </p>
          <button class="btn btn-outline-dark ">View</button>
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-6 ">
          <h2>JetSuite Airlines</h2>
          <p>
            View the monthly bit data, import history & download statistics.
          </p>
          <button class="btn btn-outline-dark ">View</button>
        </div>
        <div className="col-6">
          <h2>UPS</h2>
          <p>
            View the monthly bit data, import history & download statistics.
          </p>
          <button class="btn btn-outline-dark ">View</button>
        </div>
      </div>
      </div>
    </>
  );
};

Airline.propTypes = {
  
};
