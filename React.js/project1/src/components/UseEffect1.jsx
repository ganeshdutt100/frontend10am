import React, { useEffect, useState } from "react";

export const UseEffect1 = () => {
  const [a, setA] = useState(1);
  const [name, setName] = useState("");

  //   useEffect(() => {
  //     console.log("useEffect", a);
  //   }, [a]);

  //   useEffect(() => {
  //     console.log("useEffect", a);
  //   });

  //   useEffect(() => {
  //     console.log("useEffect", a);
  //   }, []);
  return (
    <div>
      <h1>UseEffect</h1>
      <p>{a}</p>
      <button onClick={() => setA(a + 1)}>Click me</button>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};
