
import React from "react";

function Logout() {

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/login";
  };

  return (
    <div className="logout-container">

      <div className="logout-card">

        <h1>Medicare</h1>

        <h2>Are you sure?</h2>

        <p>
          Do you really want to logout from your account?
        </p>

        <div className="logout-buttons">

          <button onClick={handleLogout}>
            Yes, Logout
          </button>

          <button onClick={() => window.location.href = "/home"}>
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}

export default Logout;
