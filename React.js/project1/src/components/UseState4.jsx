import React, { useState } from "react";

const UseState4 = () => {
  const [input, setInput] = useState("hello");
  const maxLimit = 10;
  return (
    <div>
      <input
        type="text"
        placeholder="enter your value "
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />{" "}
      <br />
      {input}
      <p style={{ color: input.length >= maxLimit ? "red" : "green" }}>
        {input.length}
      </p>
    </div>
  );
};

export default UseState4;
