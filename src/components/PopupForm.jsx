import React from "react";
const Popup = ({
  closePopup,
  name, setName,
  age, setAge,
  email, setEmail,
  mobile, setMobile,
  addUser,
}) => {
  return (
    <div className="main">
      <div className="popup">
        <div className="popup-header">
          <h2>Add User</h2>
        </div>

        <div className="close" onClick={closePopup}>✖</div>

        <input
          className="form"
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="form"
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          className="form"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form"
          type="number"
          placeholder="Mobile No"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <button className="add-btn" onClick={addUser}>Add</button>
      </div>
    </div>
  );
};

export default Popup;