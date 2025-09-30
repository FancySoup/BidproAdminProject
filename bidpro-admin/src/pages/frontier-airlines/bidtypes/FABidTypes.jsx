import React from "react";
import { Link } from "react-router-dom";
import HelloNameSelection from "../../../components/HelloNameInputOutput/HelloNameSelection";


export const FABidTypes = () => {
return(
    <div>
      <h1>Frontier Airlines - Bidtypes</h1>
      <HelloNameSelection/>
      <Link to="/">Home</Link>
    </div>
)

}