import React from "react";
import { Link } from "react-router-dom";
import CurrencyConverterAdvanced from "../../../components/CurrencyConverterAdvanced";

export const JSBidTypes = () => {
return(
    <div className="container">
      <CurrencyConverterAdvanced />
      <Link to="/">Home</Link>

    </div>
)

}