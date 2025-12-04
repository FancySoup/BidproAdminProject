import React from "react";
import { Link } from "react-router-dom";
import { BidTypesList } from "../../../components/BidTypesList/BidTypesList";
export const AABidTypes = () => {
return(
    <div className="container">
      <h1>American Airlines - Bidtypes</h1>
      <BidTypesList airline="AA" bidTypes={[]} />
      <Link to="/">Home</Link>
    </div>
)

}