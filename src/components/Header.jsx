import React from "react";
const Header = ({openPopup,}) => {
  return (
    <div className="header">
      <h1>
        User Datas
      </h1>
      <button className="button" onClick={openPopup}>
        +
      </button>
    </div>
  );
};

export default Header;