import React, { useState } from "react";

import { useSelector, useDispatch } from "react-redux";
import { selectCount, increment, decrement } from "../../redux/counterSlice";

export const SimpleCounter = () => {
  const initialCount = useSelector(selectCount);
  const dispatch = useDispatch();
    const [count, setCount] = useState(initialCount);

const Add = () => {
    dispatch(increment());
    setCount(count + 1)
}
const Subtract = () => {
  dispatch(decrement());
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
 