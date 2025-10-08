import React, { useState } from "react";

export const SimpleAddition = () => {
    const [first, setFirst] = useState("");
    const [second, setSecond] = useState("");
    const [calculation, setCalculation] = useState("?")

const Calculate = () => {
  setCalculation(Number(first) + Number(second))
}

const Clear = () => {
   setFirst("")
   setSecond("") // Just used different varieables in the use state
   setCalculation("?")
}


  return (
    <>
<div className="row">
   <div className="col-2">
      <input type="number" className="form-control" id="first" value={first} onChange={(e) => setFirst(e.target.value)}/>
   </div>
   <div className="col-1 display-6">+</div>
       <div className="col-2 display-6">
             <input type="number" className="form-control" id="second" value={second} onChange={(e) => setSecond(e.target.value)}/>
   </div>
   <div className="col-1 display-6">=</div>
   <div className="col-1 display-6">{calculation}</div>
   <div className="col-2 d-grid">
      <button className="btn btn-primary" onClick={Calculate}>
          Calculate
      </button>
   </div>
   <div className="col-2 d-grid">
      <button className="btn btn-danger" onClick={Clear}>
              Clear
      </button>
   </div>
</div>
    </>
  );
};
 