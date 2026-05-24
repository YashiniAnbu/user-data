import { useState } from "react";
const UserCard = ({ user, updateUser, deleteUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [age, setAge] = useState(user.age);
  const [email, setEmail] = useState(user.email);
  const [mobile, setMobile] = useState(user.mobile);

  const handleUpdate = () => {
    updateUser(user.id, { name, age, email, mobile });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user.name);
    setAge(user.age);
    setEmail(user.email);
    setMobile(user.mobile);
    setIsEditing(false);
  };

  return (
    <div className="card">
      {isEditing ? (
        <div className="edit-form">
          <div className="close" onClick={handleCancel}>✖</div>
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
          <button className="update" onClick={handleUpdate}>Update</button>
        </div>
      ) : (
        <>
          <div className="details">
            <p>Name: <span>{user.name}</span></p>
            <p>Age: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
            <p>Mobile No: <span>{user.mobile}</span></p>
          </div>
          <div className="btn-group">
            <button className="edit-btn" 
            onClick={() => 
            setIsEditing(true)}>
            Edit
            </button>

            <button className="delete-btn" 
            onClick={() => 
            deleteUser(user.id)}>
            Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default UserCard;