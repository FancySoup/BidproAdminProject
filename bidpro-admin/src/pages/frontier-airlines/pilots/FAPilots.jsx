import React from "react";
import { Link } from "react-router-dom";
import CurrencyCounter from "../../../components/CurrencyConverter";

export const FAPilots = () => {
return(
    <div className="container">
      <h1>Frontier Airlines - Pilots</h1>
      <CurrencyCounter/>
      <Link to="/">Home</Link>
    </div>
)

}

