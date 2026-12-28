import React, { useState } from "react";

export const UseState1 = () => {
  const [count, setCount] = useState(10);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <p>{count}</p>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
};
