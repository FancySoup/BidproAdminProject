import React, { useState, useCallback } from "react"; // <-- Added useCallback
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { selectConversions } from "../../redux/currencySlice";
import CurrencyConverterRow from "../CurrencyConverterRow/CurrencyConverterRow";
import { Link } from "react-router-dom";

// View Component that displays the CurrencyConverterList

export const CurrencyConverterList = () => {
  const conversions = useSelector(selectConversions);
  
  // UI refresh logic
  const [seed, setSeed] = useState(0);
  const forceListRefresh = useCallback(() => {
    setSeed(prevSeed => prevSeed + 1);
  }, []);

  return (
    <>
      <div className="border border-dark rounded overflow-hidden" key={seed}> 
        
        {/* Header Row */}
        <div className="row bg-white border-bottom border-dark py-2 fw-bold m-0">
          <div className="col-1 border-end border-white d-flex align-items-center">
            Name
          </div>
          <div className="col-2 border-end border-white d-flex align-items-center">
            Bank
          </div>
          <div className="col-1 border-end border-white d-flex align-items-center">
            Routing #
          </div>
          <div className="col-3 border-end border-white d-flex align-items-center">
            Time Completed
          </div>
          <div className="col-1 border-end border-white d-flex align-items-center">
            Amount
          </div>
          <div className="col-2 border-end border-white d-flex align-items-center">
            Transfer Type
          </div>
          <div className="col-1 border-end border-white d-flex align-items-center">
            Total
          </div>
          <div className="col-1 d-flex align-items-center"></div>
        </div>

        {/* Data Rows */}
        {conversions.length > 0 ? (
          conversions.map((conversion, index) => (
            <CurrencyConverterRow
              key={conversion.id} 
              conversion={conversion}
              index={index}
              onDeleteSuccess={forceListRefresh}
            />
          ))
        ) : (
          <div className="row py-3 m-0">
            <div className="col-12 text-center text-muted">
              No conversions yet
            </div>
          </div>
        )}
      </div>

      <div className="text-end mt-3 me-3">
        <Link to="/" className="fw-bold text-dark text-decoration-none">
          Back
        </Link>
      </div>
    </>
  );
};

export default CurrencyConverterList;