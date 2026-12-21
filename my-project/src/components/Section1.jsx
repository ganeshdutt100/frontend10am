// import React from "react";
//
// const Section1 = () => {
//   return <div>Section1</div>;
// };
//
// export default Section1;

import React from "react";

export const Section1 = ({ name, details }) => {
  return (
    <div>
      <h1>
        {name} , {details}
      </h1>
      <img src="/images/img1.jpeg" alt="" />
    </div>
  );
};
