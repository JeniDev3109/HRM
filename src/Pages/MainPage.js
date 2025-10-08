// src/Pages/MainPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../Css/MainPage.css";
import RedcloudLOGO from "../assets/RedcloudLOGO.png";

const MainPage = () => {
    const navigate = useNavigate();

    return (
        <div className="mainpage-wrapper">
            <div className="mainpage-navbar">
                {/* <img src={RedcloudLOGO} alt="RedCloud Logo" className="mainpage-logo" /> */}
                <img src={RedcloudLOGO}
                    alt="RedCloud Logo"
                    className="mainpage-logo"
                    onClick={() => navigate('/')}
                />
            </div>
            <div>
                <h1 className="mainpage-brand-name">Your Journey Starts Here — Build Your Career with RedCloud</h1>
            </div>

            <div className="mainpage-content">

                {/* Left - Login */}
                <div className="mainpage-panel" onClick={() => navigate("/login")}>
                    <h2><span style={{ fontWeight: "300px" }}>Access Your Account</span></h2>
                    <p>Already part of RedCloud? Sign in and continue your journey.</p>
                    <button className="mainpage-btn mainpage-btn-login">Login</button>
                </div>

                {/* Right - Register */}
                <div
                    className="mainpage-panel"
                    onClick={() => navigate("/new-register")}
                >
                    <h2>Create Your Account</h2>
                    <p>
                        New here? Begin Your Experience and start managing people
                        effectively.
                    </p>
                    <button className="mainpage-btn mainpage-btn-register">
                        Register
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MainPage;
