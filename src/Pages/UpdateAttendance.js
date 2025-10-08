// src/Pages/UpdateAttendance.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Spin, message } from "antd";
import "../Css/UpdateAttendance.css"; // New CSS

function UpdateAttendance() {
  const [records, setRecords] = useState([]);
  const [empIdFilter, setEmpIdFilter] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all records
  const fetchAll = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/attendance/all");
      setRecords(res.data);
    } catch (err) {
      alert("Failed to fetch records");
    } finally {
      setTimeout(() => setLoading(false), 1000);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const filteredRecords = () =>
    records.filter((r) =>
      r.empId.toLowerCase().includes(empIdFilter.toLowerCase())
    );

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const date = new Date(`1970-01-01T${timeStr}`);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const parseTime = (timeStr) => {
    if (!timeStr) return null;
    const date = new Date(`1970-01-01T${timeStr}`);
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}:00`;
  };

  const handleInputChange = (index, field, value) => {
    const newRecords = [...records];
    newRecords[index][field] = value;
    setRecords(newRecords);
  };

  const handleUpdate = async (record) => {
    try {
      const payload = {
        name: record.name,
        date: record.date,
        checkIn: parseTime(record.checkIn),
        checkOut: parseTime(record.checkOut),
        status: record.status,
        productionHours: parseFloat(record.productionHours),
      };

      const res = await axios.put(
        `http://localhost:8080/api/attendance/update/${record.empId}`,
        payload
      );
      message.success(res.data);
      fetchAll(); // refresh data
    } catch (err) {
      message.error("Failed to update record");
    }
  };

  if (loading) {
    return (
      <div className="attendance-spinner">
        <Spin size="large" tip="Loading Attendance Records..." />
      </div>
    );
  }

  return (
    <div className="update-attendance-wrapper">
      <h2>Update Employee Attendance</h2>

      <div className="attendance-filter-bar">
        <input
          type="text"
          placeholder="Search by Emp ID"
          value={empIdFilter}
          onChange={(e) => setEmpIdFilter(e.target.value)}
        />
      </div>

      <table className="update-attendance-table">
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Status</th>
            <th>Production Hours</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords().map((r, index) => (
            <tr key={r.id}>
              <td>{r.empId}</td>
              <td>{r.name || "-"}</td>
              <td>{r.date}</td>
              <td>
                <input
                  type="time"
                  value={r.checkIn ? r.checkIn.slice(0, 5) : ""}
                  onChange={(e) => handleInputChange(index, "checkIn", e.target.value)}
                />
              </td>
              <td>
                <input
                  type="time"
                  value={r.checkOut ? r.checkOut.slice(0, 5) : ""}
                  onChange={(e) => handleInputChange(index, "checkOut", e.target.value)}
                />
              </td>
              <td>
                <select
                  value={r.status || "Present"}
                  onChange={(e) => handleInputChange(index, "status", e.target.value)}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                </select>
              </td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={r.productionHours || 0}
                  onChange={(e) => handleInputChange(index, "productionHours", e.target.value)}
                />
              </td>
              <td>
                <button
                  className="save-attendance-btn"
                  onClick={() => handleUpdate(r)}
                >
                  Save
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UpdateAttendance;
