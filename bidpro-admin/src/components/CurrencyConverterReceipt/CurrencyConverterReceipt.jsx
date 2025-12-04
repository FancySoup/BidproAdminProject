import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectConversions } from "../../redux/currencySlice";

export const CurrencyConverterReceipt = () => {
  const navigate = useNavigate();
  const conversions = useSelector(selectConversions);

  // Get the most recent conversion
  const lastConversion =
    conversions.length > 0 ? conversions[conversions.length - 1] : null;


    // Prevents errors if no receipt exists
  if (!lastConversion) {
    return (
      <div className="container mt-5">
        <p>ERROR: Recept Doesn't Exist</p>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="fluid-container">
        <div className="row">
          <div className="col-8">
            <div className="border rounded border-dark p-3">
              {/* Header */}
              <div className="row">
                <div className="col-12 text-center border-dark border-top border-bottom">
                  <h3 className="fs-5 my-1">Receipt</h3>
                </div>
              </div>

              {/* Text */}
              <div className="row pt-2">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">
                    {lastConversion.nameFirst} {lastConversion.nameLast}
                  </p>
                </div>
              </div>

              <div className="row">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">
                    Transferring ${lastConversion.amount} by{" "}
                    {lastConversion.paymentMethod}
                  </p>
                </div>
              </div>

              {lastConversion.paymentMethod === "wire" && (
                <div className="row">
                  <div className="col-12 d-flex justify-content-end">
                    <p className="my-1">(6% fee)</p>
                  </div>
                </div>
              )}

              <div className="row">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">From {lastConversion.bank}</p>
                </div>
              </div>

              {lastConversion.paymentMethod === "wire" && (
                <div className="row">
                  <div className="col-12 d-flex justify-content-end">
                    <p className="my-1">Routing #{lastConversion.routing}</p>
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="row mt-4">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">Total: {lastConversion.calculation}</p>
                </div>
              </div>

              {/* Timestamp */}
              <div className="row mt-3 ">
                <div className="col-12 d-flex justify-content-center">
                  <p className="my-1 small">{lastConversion.timestamp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Back Button */}
        <div className="row mt-3">
          <div className="col-8 d-grid justify-content-end">
            <Link
              to={"/frontier-airlines/bidtypes"}
              className="fw-bold text-dark text-decoration-none"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};
