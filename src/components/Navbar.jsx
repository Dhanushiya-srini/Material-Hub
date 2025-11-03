import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/userSlice";

const Navbar = () => {
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const { isLoggedIn, currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const toggleAboutDropdown = () => {
    setIsAboutDropdownOpen(!isAboutDropdownOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="navbar">
      <div className="nav-img">
        {/* <img src="" alt="" /> */}
        <p>Material Hub</p>
      </div>
      <div className="item">
        <Link to="/">Home</Link>
      </div>
      <div className="item">
        <button className="dropdown-btn" onClick={toggleAboutDropdown}>
          Categories
        </button>
        {isAboutDropdownOpen && (
          <div className="dropdown-content">
            <Link
              to="/categories/engineering"
              onClick={() => setIsAboutDropdownOpen(false)}
            >
              Engineering
            </Link>
            <Link
              to="/categories/artsandscience"
              onClick={() => setIsAboutDropdownOpen(false)}
            >
              Arts and Science
            </Link>
            <Link
              to="/categories/medical"
              onClick={() => setIsAboutDropdownOpen(false)}
            >
              Medical
            </Link>
          </div>
        )}
      </div>
      <div className="item">
        <Link to="/contact">Contact</Link>
      </div>
      <div className="profile-section">
        {isLoggedIn ? (
          <div className="profile">
            <div className="profile-photo">
              <img src="/a4015f92-d1cc-4fb0-b059-96994bd9a2c8.jpg" alt="" className="circle-photo" />
            </div>
            <div className="profile-info">
              <p>{currentUser.username}</p>
              <button onClick={handleLogout}>Logout</button>
            </div>
          </div>
        ) : (
          <div className="auth-links">
            <Link to="/login">Login</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;