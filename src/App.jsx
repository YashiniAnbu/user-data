import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import Header from "./components/Header";
import UserCard from "./components/Card";
import Popup from "./components/PopupForm";

const App = () => {
  const [users, setUsers] = useState([]);
  const [showPopup, setShowPopup] =useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {

    try {
      const response =await axios.get("/users");
      setUsers(response.data);
    } 
    catch (error) {
      console.log(error);
    }
  };

  const resetForm = () => {
    setName("");
    setAge("");
    setEmail("");
    setMobile("");
    setIsEdit(false);
  };

  const openPopup = () => {
    resetForm();
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    resetForm();
  };
  const addUser = async () => {
    const newUser = {name,age,email,mobile};
    try {
      await axios.post(
        "/users",newUser
      );
      getUsers();
      closePopup();

    } 
    catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(
        `/users/${id}`
      );
      getUsers();
    } 
    catch (error) {
      console.log(error);
    }
  };


const updateUser = async (id, updatedUser) => {
  try {
    await axios.put(
      `/users/${id}`,updatedUser
    );

    getUsers();
  } 
  catch (error) {
    console.log(error);
  }
};

  return (
    <div className="container">
      <Header
        openPopup={openPopup}
      />

      <div className="users-container">
        {users.map((user) => (
         <UserCard
            key={user.id}
            user={user}
            updateUser={updateUser}
            deleteUser={deleteUser}
         />
        ))}

      </div>
      {showPopup && (
        <Popup
          closePopup={closePopup}
          name={name}
          setName={setName}
          age={age}
          setAge={setAge}
          email={email}
          setEmail={setEmail}
          mobile={mobile}
          setMobile={setMobile}
          isEdit={isEdit}
          addUser={addUser}
          updateUser={updateUser}
        />
      )}
    </div>
  );
};

export default App;


