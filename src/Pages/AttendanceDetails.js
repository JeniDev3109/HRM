import React, { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { Spin } from "antd"; // ✅ Import Button
import { useNavigate } from "react-router-dom";
import "../Css/AttendanceDetails.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo


function AttendanceDetails() {
  const [records, setRecords] = useState([]);
  const [empIdFilter, setEmpIdFilter] = useState("");
   const [yearFrom, setYearFrom] = useState("");   // ✅ From Year
  const [yearTo, setYearTo] = useState("");       // ✅ To Year
  const [loading, setLoading] = useState(true); // ✅ loading state
  const navigate = useNavigate(); // ✅ React Router navigation


  const fetchAll = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/attendance/all");
      setRecords(res.data);
    } catch {
      alert("Failed to fetch records");
    } finally {
      // ✅ Always stop loading after 1s (even if API responds faster)
      setTimeout(() => setLoading(false), 1000);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const exportToExcel = () => {
    const filtered = filteredRecords().map((r) => ({
      empId: r.empId || "-",
      name: r.name || "-",
      date: r.date || "-",
      checkIn: formatTime(r.checkIn),
      checkOut: formatTime(r.checkOut),
      status: r.productionHours >= 8 ? "Present" : "Absent",
      productionHours: r.productionHours?.toFixed(2),
      createdAt: r.createdAt?.replace("T", " ").slice(0, 19),
    }));

    const worksheet = XLSX.utils.json_to_sheet(filtered);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");
    XLSX.writeFile(workbook, "Attendance_Report.xlsx");
  };

 const filteredRecords = () => {
    return records.filter((r) => {
      const empMatch = r.empId.toLowerCase().includes(empIdFilter.toLowerCase());

      const recordYear = r.date ? new Date(r.date).getFullYear() : null;
      const fromYear = yearFrom ? parseInt(yearFrom, 10) : null;
      const toYear = yearTo ? parseInt(yearTo, 10) : null;

      const yearMatch =
        (!fromYear || recordYear >= fromYear) &&
        (!toYear || recordYear <= toYear);

      return empMatch && yearMatch;
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "-";
    const date = new Date(`1970-01-01T${timeStr}`);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
        <Spin size="large" tip="Loading Attendance Records..." />
      </div>
    );
  }

   // 📝 Generate year dropdown dynamically (e.g., 2020–2030)
  const yearOptions = [];
  for (let y = 2020; y <= new Date().getFullYear() + 1; y++) {
    yearOptions.push(y);
  }

  return (
    <div>
      
    <img src={RedcloudLOGO} 
           alt="Logo" 
           className="attendance-logo"
           onClick={() => navigate('/')}
            />

    
    <div className="all-attendance-container">
      <h2>Employee Attendance Details</h2>


    <div className="filter-bar">

  {/* ✅ Grouped Search + Year Filters */}
  <div className="filter-group">
    <input
      type="text"
      placeholder="Search by Emp ID"
      value={empIdFilter}
      onChange={(e) => setEmpIdFilter(e.target.value)}
    />

    {/* From Year */}
    <select value={yearFrom} onChange={(e) => setYearFrom(e.target.value)}>
      <option value="">From Year</option>
      {yearOptions.map((y) => (
        <option key={y} value={y}>{y}</option>
      ))}
    </select>

    {/* To Year */}
    <select value={yearTo} onChange={(e) => setYearTo(e.target.value)}>
      <option value="">To Year</option>
      {yearOptions.map((y) => (
        <option key={y} value={y}>{y}</option>
      ))}
    </select>
  </div>

  {/* ✅ Export Button on Right */}
  <button className="export-button" onClick={exportToExcel}>
    Export to Excel
  </button>
</div>


      <table className="attendance-table">
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Status</th>
            <th>Production Hours</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords().map((r) => (
            <tr key={r.id}>
              <td>{r.empId}</td>
              <td>{r.name || "-"}</td>
              <td>{r.date}</td>
              <td>{formatTime(r.checkIn)}</td>
              <td>{formatTime(r.checkOut)}</td>
              <td>{r.productionHours >= 8 ? "Present" : "Absent"}</td>
              <td>{r.productionHours?.toFixed(2)}</td>
              <td>{r.createdAt?.replace("T", " ").slice(0, 19)}</td>
            </tr>
          ))}
        </tbody>
      </table>

       {/* Update button at bottom-right */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
        <button
          className="update-button"
          onClick={() => navigate("/update-attendance-details")}
        >
          Update
        </button>
      </div>
      
    </div>
    </div>
  );
}

export default AttendanceDetails;
