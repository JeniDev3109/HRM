// src/Pages/HomePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../Css/HomePage.css';
import RedcloudLOGO from '../assets/RedcloudLOGO.png'; // ✅ import your logo

const HomePage = () => {
  const navigate = useNavigate();

 
   return (
    <div className="homepage-container">
    
      <div className="content-wrapper">
        <div className="homepage-overlay">
          <div className="content-box">
            <h1 className="homepage-title">
             <span className="welcome-letters">
    {"Welcome to".split("").map((char, index) => (
      <span key={index} style={{ animationDelay: `${index * 0.1}s` }}>
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
              
              <span className="homepage-highlight">
                <img
            src={RedcloudLOGO}
            alt="RedCloud Logo"
            style={{ width: "280px", margin: "16px auto", display: "block", height: "90px" }}
          />
              </span>
            </h1>
            <p className="homepage-subtitle">Manage people and tasks effectively</p>
            <button className="homepage-login-btn" onClick={() => navigate('/mainpage')}>
              Get Started
            </button>
          </div>
        </div>

      
      </div>
    </div>
  );
};


export default HomePage;
