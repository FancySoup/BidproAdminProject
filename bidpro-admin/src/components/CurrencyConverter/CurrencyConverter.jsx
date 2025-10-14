import React, { useState } from "react";

export const CurrencyCounter = () => {
  const [usDollar, setUsDollar] = useState("");
  const [conversion, setConversion] = useState(0.85);
  const [calculation, setCalculation] = useState("");

  const handleUsDollar = (e) => {
    setUsDollar(e.target.value);
  };

  const handleSubmit = () => {
    const usdValue = Number(usDollar).toFixed(2); // safely format to 2 decimals
    const converted = (Number(usDollar) * Number(conversion)).toFixed(2);
    let symbol = "";
    if (conversion === 0.85) {
      symbol = "€";
    } else if (conversion === 147.9) {
      symbol = "¥";
    } else if (conversion === 0.74) {
      symbol = "£";
    }
    if (usDollar <= 0 || usDollar === "") {
      setCalculation("");
    } else {
      setCalculation(`$${usdValue} converted to ${symbol}${converted}`);
    }
  };

  const handleClear = () => {
    setUsDollar("");
    setConversion(0.85);
    setCalculation("");
  };

  return (
    <>
      <div className="container-fluid my-4">
        <div className="row">
          <div className="col-4">
            <div className="border rounded border-dark p-3 ">
              <div className="row p-1">
                <h2>Currency Converter</h2>
              </div>
              <div className="row p-2">
                {/* Us Dollar imput */}
                <div className="col-7 ">
                  <input
                    type="number"
                    className="form-control border-dark"
                    id="first"
                    placeholder="Us Dollar"
                    value={usDollar}
                    onChange={handleUsDollar} 
                  />
                </div>
                <div className="col-5">
                  <select
                    id="currency-select"
                    name="currency"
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
              <div className="row p-2">
                <div className="col-3 d-grid display-2">
                  <button className="btn btn-primary" onClick={handleSubmit}>
                    Submit
                  </button>
                </div>
                <div className="col-2 d-grid">
                  <button className="btn btn-danger" onClick={handleClear}>
                    Clear
                  </button>
                </div>
                {/* Answer */}
                <div className="row">
                  <div className="col-12">{calculation}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
