import React, { useState } from "react";

export const UseState2 = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",

        backgroundColor: isOn ? "#fff9c4" : "#222",
        color: isOn ? "#000" : "#fff",
      }}
    >
      <h1>{isOn ? "Bulb on" : "Bulb Off"}</h1>
      <button onClick={() => setIsOn(!isOn)}>{isOn ? "OFF" : "ON"}</button>

      <input type="text" />
    </div>
  );
};
