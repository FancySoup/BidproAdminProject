import React from "react";
import PropTypes from "prop-types";
import { BidType } from "../BidType/BidType";

// View Component that displays the BidTypesList

export const BidTypesList = ({ bidTypes }) => {
  return (
    <div className="container-fluid">
      <div className="row fw-bold">
        <div className="col-1 text-left">ID</div>
        <div className="col-3 text-left">Bid Types</div>
        <div className="col-1 text-center">Status</div>
        <div className="col-2 text-center"># Bid Periods</div>
        <div className="col-3 text-center">Last Import</div>
         <div className="col-2 justify-content-end d-flex">
          <button 
            className="btn btn-link p-0 me-3 text-dark" 
            aria-label="Filter"
            title="Filter"
          >
            <i className="bi bi-funnel-fill text-primary fs-5"></i>
          </button>
          <button 
            className="btn btn-link p-0 me-3 text-dark" 
            aria-label="Add new"
            title="Add new"
          >
            <i className="bi bi-plus-lg text-primary fs-5"></i>
          </button>
          <button 
            className="btn btn-link p-0 text-dark" 
            aria-label="Refresh"
            title="Refresh"
          >
            <i className="bi bi-arrow-repeat text-primary fs-5"></i>
          </button>
        </div>
      </div>
      {bidTypes.map((bidType, index) => (
        <div 
          key={bidType.id} 
        >
          <BidType 
            {...bidType} 
            id={index + 1}
          />
        </div>
      ))}
    </div>
  );
};

BidTypesList.propTypes = {
  bidTypes: PropTypes.arrayOf(PropTypes.object).isRequired, 
};