import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom"; // ✅ import router helpers
import "./Navbar.css";
import logo from "../assets/logo.png"; // adjust path as needed

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLoanDropdown, setShowLoanDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();   // remove saved user info
    navigate("/");          // redirect back to login
  };

  return (
    <div className="navbar">
      <div className="logo">
        <img src={logo} alt="Pocket Logo" className="logo-img" />
        {/*<div className="logo-box">PA</div>*/}
        <div>
          <h3>Pocket Application</h3>
          <small>Management System</small>
        </div>
      </div>

      <div className="menu">
        {/* ✅ use NavLink instead of plain span */}
        <NavLink to="/dashboard" className="menu-link">Dashboard</NavLink>
       
        <span onClick={() => setShowLoanDropdown(!showLoanDropdown)}>
          Master Setup ▾
        </span>

        {showLoanDropdown && (
          <div className="MSdropdown">
            <p>Customer Master</p>
            <p>Loan Scheme</p>
            <p>Branch Master</p>
          </div>
        )}

        <div className="menu-item">
        <span onClick={() => setShowLoanDropdown(!showLoanDropdown)}>
        Loan Processing ▾
        </span>
        {showLoanDropdown && (
        <div className="dropdown">
        <NavLink to="/loan/new" className="dropdown-link">New Loan</NavLink>
        <NavLink to="/loan/approval" className="dropdown-link">Loan Approval</NavLink>
        <NavLink to="/loan/disbursement" className="dropdown-link">Disbursement</NavLink>
        </div>
        )}
        </div>
    
        {/*<span onClick={() => setShowDropdown(!showDropdown)}>
          Loan Processing ▾
        </span>

        {showDropdown && (
          <div className="LPdropdown">
            <p>New Loan</p>
            <p>Loan Approval</p>
            <p>Disbursement</p>
          </div>
        )}*/}

    <NavLink to="/collection" className="menu-link">Collection</NavLink>
    <NavLink to="/accounting" className="menu-link">Accounting</NavLink>
    <NavLink to="/reports" className="menu-link">Reports</NavLink>

        {/* ✅ add logout button */}
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;