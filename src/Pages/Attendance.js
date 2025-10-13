import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/Attendance.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo
import { useNavigate } from 'react-router-dom';



function Attendance() {

    const navigate = useNavigate();
  
  const [form, setForm] = useState({ empId: "", name: "", date: "", checkIn: "" });
  const [checkoutForm, setCheckoutForm] = useState({ empId: "", name: "", date: "", checkOut: "" });
  const [message, setMessage] = useState("");
  const [clock, setClock] = useState("");

  const apiBase = "http://localhost:8080/api/attendance";

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setClock(timeString);
    }, 1000);

    // Get empId and name from localStorage
    const storedEmpId = localStorage.getItem("empId") || "";
    const storedName = localStorage.getItem("name") || "";

    setForm((prev) => ({
      ...prev,
      empId: storedEmpId,
      name: storedName,
    }));

    setCheckoutForm((prev) => ({
      ...prev,
      empId: storedEmpId,
      name: storedName,
    }));

    return () => clearInterval(interval);
  }, []);

const handleCheckin = async (e) => {
  e.preventDefault();
  try {
    const now = new Date();
    const currentDate = now.toISOString().split("T")[0];
    const currentTime = now.toTimeString().split(" ")[0];

    // Show date & time immediately in inputs
    setForm(prev => ({
      ...prev,
      date: currentDate,
      checkIn: currentTime,
    }));

    // Send to API
    await axios.post(`${apiBase}/checkin`, {
      ...form,
      date: currentDate,
      checkIn: currentTime
    });

    setMessage("✅ Check-in successful.");
  } catch (err) {
    setMessage(err.response?.data?.message || "❌ Check-in failed.");
  }
};


  const handleCheckout = async (e) => {
  e.preventDefault();
  try {
    const now = new Date();
    const currentDate = now.toISOString().split("T")[0];
    const currentTime = now.toTimeString().split(" ")[0];

    // Show date & time immediately in inputs
    setCheckoutForm(prev => ({
      ...prev,
      date: currentDate,
      checkOut: currentTime,
    }));

    // Send to API
    await axios.post(`${apiBase}/checkout`, null, {
      params: {
        ...checkoutForm,
        date: currentDate,
        checkOut: currentTime
      }
    });

    setMessage("✅ Check-out successful.");
  } catch (err) {
    setMessage(err.response?.data?.message || "❌ Check-out failed.");
  }
};


  return (
    <div>
    <img src={RedcloudLOGO} 
           alt="Logo" 
           className="attendance-logo"
           onClick={() => navigate('/')}
            />
    <div className="page-wrapper">
       
      <div className="attendance-container">
        <h2>Employee Attendance</h2>

        <div className="digital-clock">{clock}</div>

        <p className="logged-user">
          {/* Logged in as: <strong>{form.name} ({form.empId})</strong> */}
          Logged in : <strong>{form.empId} - {form.name}</strong>
        </p>

        <p className="message">{message}</p>

        <div className="form-container">
          {/* Check-In Form */}
          <form className="form" onSubmit={handleCheckin}>
            <h3>Check In</h3>
            <input
              type="text"
              placeholder="Employee ID"
              value={form.empId}
              readOnly
            />
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              readOnly
            />
            <input
              type="date"
              value={form.date}
              readOnly
            />
            <input
              type="time"
              value={form.checkIn}
              readOnly
            />
            <button type="submit" onClick={() => {
              const now = new Date();
              setForm({
                ...form,
                date: now.toISOString().split("T")[0],
                checkIn: now.toTimeString().split(" ")[0],
              });
            }}>
              Check In
            </button>
          </form>

          {/* Check-Out Form */}
          <form className="form" onSubmit={handleCheckout}>
            <h3>Check Out</h3>
            <input
              type="text"
              placeholder="Employee ID"
              value={checkoutForm.empId}
              readOnly
            />
            <input
              type="text"
              placeholder="Name"
              value={checkoutForm.name}
              readOnly
            />
            <input
              type="date"
              value={checkoutForm.date}
              readOnly
            />
            <input
              type="time"
              value={checkoutForm.checkOut}
              readOnly
            />
            <button type="submit" onClick={() => {
              const now = new Date();
              setCheckoutForm({
                ...checkoutForm,
                date: now.toISOString().split("T")[0],
                checkOut: now.toTimeString().split(" ")[0],
              });
            }}>
              Check Out
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Attendance;
