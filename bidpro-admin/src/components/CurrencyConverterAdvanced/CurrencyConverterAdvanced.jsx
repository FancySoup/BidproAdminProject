import React, { useState } from "react";
import { useFormik } from "formik";

export const CurrencyConverterAdvanced = () => {
  const [conversion, setConversion] = useState(0.85);
  const [calculation, setCalculation] = useState("");
  const [selection, setSelection] = useState("cash");
  const [showReceipt, setShowReceipt] = useState(false);
  const [submittedValues, setSubmittedValues] = useState(null);


  // Formik setup
  const formik = useFormik({
    initialValues: {
      nameFirst: "",
      nameLast: "",
      bank: "",
      routing: "",
      amount: "",
    },
    validate: (values) => {
      const errors = {};

      if (!values.nameFirst.trim()) {
        errors.nameFirst = "Required.";
      }
      if (!values.nameLast.trim()) {
        errors.nameLast = "Required.";
      }
      if (!values.bank.trim()) {
        errors.bank = "Required.";
      }
      if (selection === "wire") {
        if (!values.routing.trim()) {
          errors.routing = "Required.";
        } else if (!/^\d{9}$/.test(values.routing)) {
          errors.routing = "Must be 9 digits.";
        }
      }
      if (!values.amount || values.amount <= 0) {
        errors.amount = "Enter a valid amount";
      }

      return errors;
    },
    onSubmit: (values) => {
      let symbol = "";
      if (conversion === 0.85) symbol = "€";
      if (conversion === 147.9) symbol = "¥";
      if (conversion === 0.74) symbol = "£";

      const usdValue = Number(values.amount).toFixed(2);
      let converted = Number(values.amount) * conversion;

      // Apply 6% fee for wire transfers
      if (selection === "wire") converted *= 0.94;

      setCalculation(
        `$${usdValue} converted to ${symbol}${converted.toFixed(2)}`
      );
      setSubmittedValues(values);
      setShowReceipt(true);
      
    },
  });

  const handleClear = () => {
    formik.resetForm();
    setConversion(0.85);
    setCalculation("");
    setSelection("cash");
    setShowReceipt(false);
    setSubmittedValues(null);
  };

  return (
    <>
      <div className="container-fluid my-4">
        <div className="row">
          <div className="col-4">
            <div className="border rounded border-dark p-3">
              <h2 className="p-1">Currency Converter</h2>

              {/* Payment Method */}
              <div className="row g-0 p-2 text-center bg-black rounded m-1">
                {["cash", "check", "wire"].map((type) => (
                  <div className="col-4" key={type}>
                    <input
                      type="radio"
                      className="btn-check"
                      name="options-base"
                      id={type}
                      autoComplete="off"
                      checked={selection === type}
                      onChange={() => {
                        setSelection(type);
                        if (type === "wire") {
                          alert("A 6% wire transfer fee will be applied.");
                        }
                      }}
                    />
                    <label
                      className="btn btn-outline-primary w-100 text-white py-2"
                      style={{ border: "1px solid black" }}
                      htmlFor={type}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </label>
                  </div>
                ))}
              </div>

              {/* Form */}
              <form onSubmit={formik.handleSubmit}>
                <div className="row p-2 pt-0 pb-0">
                  <div className="col-6">
                    First Name:
                    <input
                      type="text"
                      name="nameFirst"
                      className="form-control border-dark"
                      value={formik.values.nameFirst}
                      onChange={formik.handleChange}
                    />
                    {formik.touched.nameFirst && formik.errors.nameFirst && (
                      <div className="text-danger">
                        {formik.errors.nameFirst}
                      </div>
                    )}
                  </div>

                  <div className="col-6">
                    Last Name:
                    <input
                      type="text"
                      name="nameLast"
                      className="form-control border-dark"
                      value={formik.values.nameLast}
                      onChange={formik.handleChange}
                    />
                    {formik.touched.nameLast && formik.errors.nameLast && (
                      <div className="text-danger">
                        {formik.errors.nameLast}
                      </div>
                    )}
                  </div>
                </div>

                <div className="row p-2 pt-0 pb-0">
                  <div className={selection === "wire" ? "col-6" : "col-12"}>
                    Bank:
                    <input
                      type="text"
                      name="bank"
                      className="form-control border-dark"
                      value={formik.values.bank}
                      onChange={formik.handleChange}
                    />
                    {formik.touched.bank && formik.errors.bank && (
                      <div className="text-danger">{formik.errors.bank}</div>
                    )}
                  </div>

                  {selection === "wire" && (
                    <div className="col-6">
                      Routing #:
                      <input
                        type="text"
                        name="routing"
                        className="form-control border-dark"
                        value={formik.values.routing}
                        onChange={formik.handleChange}
                      />
                      {formik.touched.routing && formik.errors.routing && (
                        <div className="text-danger">
                          {formik.errors.routing}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="row p-2 pt-0">
                  <div className="col-6">
                    Amount:
                    <input
                      type="number"
                      name="amount"
                      className="form-control border-dark"
                      placeholder="0"
                      value={formik.values.amount}
                      onChange={formik.handleChange}
                    />
                    {formik.touched.amount && formik.errors.amount && (
                      <div className="text-danger">{formik.errors.amount}</div>
                    )}
                  </div>

                  <div className="col-6">
                    To:
                    <select
                      className="form-select border-dark-subtle"
                      value={conversion}
                      onChange={(e) => setConversion(Number(e.target.value))}
                    >
                      <option value={0.85}>Euro</option>
                      <option value={147.9}>Yen</option>
                      <option value={0.74}>Pound</option>
                    </select>
                  </div>
                </div>

                <div className="row p-2 d-flex justify-content-end">
                  <div className="col-3 d-grid">
                    <button type="submit" className="btn btn-info text-white">
                      Submit
                    </button>
                  </div>
                  <div className="col-2 d-grid">
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={handleClear}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {showReceipt && (
      <div className="fluid-container">
        <div className="row">
          <div className="col-4">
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
                    {submittedValues?.nameFirst} {submittedValues?.nameLast}

                  </p>
                </div>
              </div>

              <div className="row">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">
                    Transferring ${submittedValues?.amount} by {selection}
                  </p>
                </div>
              </div>

              {selection === "wire" && (
                <div className="row">
                  <div className="col-12 d-flex justify-content-end">
                    <p className="my-1">(6% fee)</p>
                  </div>
                </div>
              )}

              <div className="row">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">From {submittedValues?.bank}</p>
                </div>
              </div>

              {selection === "wire" && (
                <div className="row">
                  <div className="col-12 d-flex justify-content-end">
                    <p className="my-1">Routing #{submittedValues?.routing}</p>
                  </div>
                </div>
              )}

              {/* Total */}

              <div className="row mt-4">
                <div className="col-12 d-flex justify-content-end">
                  <p className="my-1">Total: {calculation}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </>
  );
};
