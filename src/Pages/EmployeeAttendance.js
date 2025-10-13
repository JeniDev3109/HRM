import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/AttendanceDetails.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo
import { useNavigate } from 'react-router-dom';



function EmployeeAttendance() {

    const navigate = useNavigate();
  
  const [records, setRecords] = useState([]);
  const empId = localStorage.getItem("empId"); // from login

  const fetchEmployeeAttendance = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/attendance/emp/${empId}`);
      setRecords(res.data);
    } catch (err) {
      alert("Failed to fetch employee attendance");
    }
  };

  useEffect(() => {
    if (empId) {
      fetchEmployeeAttendance();
    }
  }, [empId]);

  const formatTime = (timeStr) => {
    if (!timeStr) return "-";
    const date = new Date(`1970-01-01T${timeStr}`);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div> <img src={RedcloudLOGO} 
           alt="Logo" 
           className="attendance-logo"
           onClick={() => navigate('/')}
            />
    <div className="all-attendance-container">
      <h2>My Attendance</h2>
      <h4>Employee ID: {empId}</h4>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Status</th>
            <th>Production Hours</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {records.length > 0 ? (
            records.map((r) => (
              <tr key={r.id}>
                <td>{r.date}</td>
                <td>{formatTime(r.checkIn)}</td>
                <td>{formatTime(r.checkOut)}</td>
                <td>{r.productionHours >= 8 ? "Present" : "Absent"}</td>
                <td>{r.productionHours?.toFixed(2)}</td>
                <td>{r.createdAt?.replace("T", " ").slice(0, 19)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No attendance records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default EmployeeAttendance;
