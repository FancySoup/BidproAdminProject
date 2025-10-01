import React, { useState } from "react";

export const SimpleCounter = () => {
    const [count, setCount] = useState(0);

const Add = () => {
    setCount(count + 1)
}
const Subtract = () => {
    setCount(count - 1)
}

  return (
    <>
<div className="row">
   <div className="col display-6">Counter: {count}</div>
      <div className="col-1">
      <button className="btn btn-primary" onClick={Add}>+</button>
   </div>
      <div className="col-1">
      <button className="btn btn-primary" onClick={Subtract}>-</button> 
   </div>
</div>
    </>
  );
};
 