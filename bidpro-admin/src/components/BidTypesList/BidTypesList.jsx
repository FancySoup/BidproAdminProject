import React from "react";
import PropTypes from "prop-types";
import { BidType } from "../BidType/BidType";

import { useSelector } from "react-redux";
import { selectBidTypes } from "../../redux/bidTypeSlice";

// View Component that displays the BidTypesList

export const BidTypesList = ({airline, bidTypes }) => {
  const AllBidTypes = useSelector(selectBidTypes);
  if(AllBidTypes && AllBidTypes.length > 0){
    bidTypes = AllBidTypes.filter(bidType => bidType.airline === airline);
  }

  return (
    <div className="table-responsive">
      <section className="flex-table">
        <div className="flex-row header">
          <div className="flex-column ">ID</div>
          <div className="flex-column ">Bid Types</div>
          <div className="flex-column ">Status</div>
          <div className="flex-column "># Bid Periods</div>
          <div className="flex-column ">Last Import</div>
          <div className="flex-column">&nbsp;</div>
        </div>
      {bidTypes.map((bidType) => {
        return <BidType key={bidType.id} bidType={bidType} />;
      })}
      </section>
   </div>
  );
};

BidTypesList.propTypes = {
  bidTypes: PropTypes.arrayOf(PropTypes.object).isRequired,
};
