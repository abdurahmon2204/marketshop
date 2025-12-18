import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MARKETSHOP</div>

      <ul className="nav-links">
        <li><NavLink to="/" >Home</NavLink></li>
        <li><NavLink to="/about" >About</NavLink></li>
        <li><NavLink to="/contact" >Contact</NavLink></li>
        <li><NavLink to="/product" >Product</NavLink></li>
      </ul>

      <div className="nav-buttons">
        <NavLink to={"/cart"} className="btn">Cart</NavLink>
        <NavLink to={"/login"} className="btn">Login</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
