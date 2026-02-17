import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
      <div 
        className="hero-section">
        <div className="hero-overlay">
          <h1>Welcome<br></br> to <br></br>RedConnect!</h1>
          <p>Donate blood, save lives!</p>
          <div className="hero-buttons">
            <Link to="/login" className="btn btn-primary">
              Register as Donor ❤️
            </Link>
            <Link to="/findblood" className="btn btn-secondary">
              Get Blood 🚨
            </Link>
          </div>
        </div>
      </div>
  );
};

export default Home;

