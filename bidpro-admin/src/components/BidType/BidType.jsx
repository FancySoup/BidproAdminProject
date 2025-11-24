import React from "react";
import PropTypes from "prop-types";

// Interactive Component that displays the BidType

export const BidType = ({ id, seat, domicile, fleet, status, numBidPeriods, importedOn }) => {
  
  return (
    <div className={`row align-items-center border-top border-grey ${id%2 - 1 == 0 ? 'bg-grey-secondary' : 'bg-white'}`}>
      <div className="col-1 text-left">{id}</div>
      <div className="col-3 text-left">{seat} {domicile} {fleet}</div>
      <div className="col-1 text-center">{status}</div>
      <div className="col-2 text-center">{numBidPeriods}</div>
      <div className="col-3 text-center">{importedOn}</div>
      <div className="col-2">
        <button className="btn btn-cloud mt-1 w-100"><i class="bi bi-cloud-download-fill"></i> Retry import</button>
        <button className="btn btn-dim mt-1 w-100">Bid Periods »</button>
        <button className="btn btn-dim mt-1 w-100">Import History »</button>
        <button className="btn btn-danger mt-1 mb-1 w-100"><span className="fw-bold">X</span> Delete</button>
      </div>
    </div>
  );
};

BidType.propTypes = {
    id: PropTypes.number,
    fleet: PropTypes.string,
    seat: PropTypes.string,
    domicile: PropTypes.string,
    status: PropTypes.string,
    numBidPeriods: PropTypes.number,
    importedOn: PropTypes.string, 
};

BidType.defaultProps = {
    id: 1,
    fleet: "73G",
    seat: "FO",
    domicile: "LAX",
    status: "0",
    numBidPeriods: 1,
    importedOn: "Nov 1 2017 12:00AM",
};