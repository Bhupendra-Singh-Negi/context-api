import React, { useContext } from "react";
import UserContext from "../context/UserContext";
const Profile = () => {
  const { user } = useContext(UserContext);
  if (!user) {
    return (
      <div className="bg-green-300 px-4 py-2 mt-5">
        <h1>Please login</h1>
      </div>
    );
  }

  return (
    <div  className="bg-green-300 px-4 py-2 mt-5">
      <h1>Welcome to profile page</h1>
      <h2>{user.username}</h2>
    </div>
  );
};

export default Profile;
