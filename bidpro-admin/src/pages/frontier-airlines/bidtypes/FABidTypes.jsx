import React from "react";
import { Link } from "react-router-dom";
import HelloNameSelection from "../../../components/HelloNameSelection";
import CurrencyConverterAdvanced from "../../../components/CurrencyConverterAdvanced";

export const FABidTypes = () => {
return(
    <div>
      <h1>Frontier Airlines - Bidtypes</h1>
      <HelloNameSelection/>
      <CurrencyConverterAdvanced/>
      <Link to="/">Home</Link>
    </div>
)

}