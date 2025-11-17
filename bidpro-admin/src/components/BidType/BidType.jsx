import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

// View Component that displays the BidType

export const BidType = ({ id, seat, domicile, fleet, status, numBidPeriods, importedOn }) => {
  return (
    <>
      <div className="row align-items-center bg-grey">
        <div className="col-1 text-left">{id}</div>
        <div className="col-3 text-left">{seat} {domicile} {fleet}</div>
        <div className="col-1 text-left">{status}</div>
        <div className="col-2 text-center">{numBidPeriods}</div>
        <div className="col-3 text-left">{importedOn}</div>
        <div className="col-2">
          <button className="btn btn-cloud mt-1 w-100">☁️ Retry import</button>
          <button className="btn btn-dim mt-1 w-100">Bid Periods »</button>
          <button className="btn btn-dim mt-1 w-100">Import History »</button>
          <button className="btn btn-danger mt-1 w-100"><span className="fw-bold">X</span> Delete</button>
        </div>
      </div>
    </>
  );
};

BidType.propTypes = {
    id: PropTypes.number,
    airline: PropTypes.string,
    fleet: PropTypes.string,
    seat: PropTypes.string,
    domicile: PropTypes.string,
    status: PropTypes.string,
    numBidPeriods: PropTypes.number,
    importedOn: PropTypes.string
};

BidType.defaultProps = {
    id: 1,
    airline: "American Airlines",
    fleet: "73G",
    seat: "Captain",
    domicile: "ANC",
    status: "Current",
    numBidPeriods: 1,
    importedOn: "Nov 1 2017 12:00AM"
};