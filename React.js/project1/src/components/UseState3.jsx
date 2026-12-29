import React, { useState } from "react";

const UseState3 = () => {
  const [fontSize, setFontSize] = useState(16);
  return (
    <div>
      <p style={{ fontSize: `${fontSize}px` }}>Lorem ipsum dolor sit amet.</p>
      <button onClick={() => setFontSize(fontSize + 2)}>Zoom in </button>
      <button onClick={() => setFontSize(fontSize > 10 ? fontSize - 2 : 10)}>
        Zoom out
      </button>

      <button onClick={() => setFontSize(16)}>Reset</button>
    </div>
  );
};

export default UseState3;
