import { useState, useEffect } from "react";

export const UseEffect2 = () => {
  const [value, setValue] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setValue(data));
  }, []);
  return (
    <div>
      <ul>
        {value.map((user) => (
          <li key={user.id}> {user.name}</li>
        ))}
      </ul>
    </div>
  );
};
