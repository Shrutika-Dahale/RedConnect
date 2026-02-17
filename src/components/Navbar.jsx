import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { FaTint, FaHome, FaSearch, FaExclamationTriangle, FaUser } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <FaTint color="red" size={28} /> RedConnect
      </div>

      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
          <FaHome /> Home
        </NavLink>

        <NavLink to="/donor" className={({ isActive }) => isActive ? "active" : ""}>
          <FaSearch /> Find Donor
        </NavLink>

        <NavLink to="/findblood" className={({ isActive }) => isActive ? "active" : ""}>
          <FaExclamationTriangle /> Emergency
        </NavLink>

        <NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>
          <FaUser /> Be the Donor
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;