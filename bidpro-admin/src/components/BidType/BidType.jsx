import React from "react";
import PropTypes from "prop-types";

// Interactive Component that displays the BidType

export const BidType = ({
  bidType: { id, seat, fleet, domicile, status, numBidPeriods, lastImported },
}) => (
  <div
    className={`flex-row align-items-center border-top border-grey ${
      (id % 2) - 1 == 0 ? "bg-grey-secondary" : "bg-white"
    }`}
  >
    <div className="flex-column ">{id}</div>
    <div className="flex-column ">
      {seat} {domicile} {fleet}
    </div>
    <div className="flex-column ">{status}</div>
    <div className="flex-column ">{numBidPeriods}</div>
    <div className="flex-column ">{lastImported}</div>
    <div className="flex-column">
      <button className="btn btn-primary btn-small btn-block">import</button>
      <button className="btn btn-dim mt-1 w-100">Bid Periods »</button>
      <button className="btn btn-dim mt-1 w-100">Import History »</button>
      <button className="btn btn-danger mt-1 mb-1 w-100">
        <span className="fw-bold">X</span> Delete
      </button>
    </div>
  </div>
);

BidType.propTypes = {
  id: PropTypes.number,
  fleet: PropTypes.string,
  seat: PropTypes.string,
  domicile: PropTypes.string,
  status: PropTypes.string,
  numBidPeriods: PropTypes.number,
  lastImported: PropTypes.string,
};

BidType.defaultProps = {
  id: 1,
  fleet: "73G",
  seat: "FO",
  domicile: "LAX",
  status: "0",
  numBidPeriods: 1,
  lastImported: "Nov 1 2017 12:00AM",
};
