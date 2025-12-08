import React from "react";
import { CurrencyConverterList } from "../../components/CurrencyConverterList/CurrencyConverterList";

export const CurrencyConverterResultsPage = () => {
  return (
    <div className="container border border-dark rounded my-4 p-3">
      <h2 className="mb-3">Saved Data</h2>
      <CurrencyConverterList />
    </div>
  );
};