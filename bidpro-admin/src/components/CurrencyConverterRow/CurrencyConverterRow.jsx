import React from "react";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { deleteConversion } from "../../redux/currencySlice";

export const CurrencyConverterRow = ({ 
    conversion = {}, 
    index = 0,
    onDeleteSuccess // <-- Receive the refresh function
}) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteConversion(Number(conversion.id))); 
    
    // call force refresh
    if (onDeleteSuccess) {
        onDeleteSuccess(); 
    }
  };

  return (
    <div className={`row m-0 ${index % 2 === 0 ? "bg-grey" : "bg-grey-secondary"}`}>
      <div className="col-1 border-end border-white d-flex align-items-center">
        <p className="mb-0">{conversion.nameFirst} {conversion.nameLast}</p>
      </div>
      <div className="col-2 border-end border-white d-flex align-items-center">
        <p className="mb-0">{conversion.bank}</p>
      </div>
      <div className="col-1 border-end border-white d-flex align-items-center">
        <p className="mb-0">{conversion.routing !== "N/A" ? conversion.routing : ""}</p>
      </div>
      <div className="col-3 border-end border-white d-flex align-items-center">
        <p className="mb-0">{conversion.timestamp}</p>
      </div>
      <div className="col-1 border-end border-white d-flex align-items-center">
        <p className="mb-0">${conversion.amount}</p>
      </div>
      <div className="col-2 border-end border-white d-flex align-items-center">
        <p className="mb-0">
          {conversion.paymentMethod?.charAt(0).toUpperCase() +
            conversion.paymentMethod?.slice(1)}
        </p>
      </div>
      <div className="col-1 border-end border-white d-flex align-items-center">
        <p className="mb-0">{conversion.calculation}</p>
      </div>
      <div className="col-1 d-flex align-items-center justify-content-center">
        <button
          className="btn btn-link text-danger text-decoration-none fw-bold p-0"
          onClick={handleDelete}
        >
          DELETE
        </button>
      </div>
    </div>
  );
};

CurrencyConverterRow.propTypes = {
  conversion: PropTypes.shape({
    id: PropTypes.number, 
    nameFirst: PropTypes.string,
    nameLast: PropTypes.string,
    bank: PropTypes.string,
    routing: PropTypes.string,
    amount: PropTypes.string,
    paymentMethod: PropTypes.string,
    convertedAmount: PropTypes.string,
    symbol: PropTypes.string,
    calculation: PropTypes.string,
    timestamp: PropTypes.string,
  }),
  index: PropTypes.number,
  onDeleteSuccess: PropTypes.func,
};

export default CurrencyConverterRow;