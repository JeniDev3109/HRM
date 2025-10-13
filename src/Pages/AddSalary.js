// src/Pages/AddSalary.js
import React, { useState } from "react";
import axios from "axios";
import "../Css/AddSalary.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo
import { useNavigate } from 'react-router-dom';


const AddSalary = () => {
  const [salary, setSalary] = useState({
    empId: "",
    empName: "",
    designation: "",
    location: "",
    doj: "",
    uanNumber: "",
    pfNo: "",
    bankAccount: "",
    yearSalary: "",
    salaryMonth: "",
    daysInMonth: "",
    daysPayable: "",
    lop: "",
  });

  const navigate = useNavigate();

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSalary((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "daysInMonth" || name === "daysPayable"
        ? {
            lop:
              name === "daysInMonth"
                ? value - prev.daysPayable
                : prev.daysInMonth - value,
          }
        : {}),
    }));
  };

  const fetchEmployeeInfo = async () => {
    if (!salary.empId) return;
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.get(
        `http://localhost:8080/api/employees/bank-details/${salary.empId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSalary((prev) => ({ ...prev, ...response.data }));
    } catch (err) {
      console.error(err);
      alert("❌ Failed to fetch employee info");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("authToken");
      const response = await axios.post(
        "http://localhost:8080/api/salary/calculate",
        salary,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data);
    } catch (err) {
      console.error(err);
      alert("❌ Error generating payslip");
    }
  };

  return (
    <div>
      <img src={RedcloudLOGO} 
           alt="Logo" 
           className="attendance-logo"
           onClick={() => navigate('/')}
            />
   
    <div className="excel-wrapper">
      
      <h2><strong>Create Employee Payslip</strong></h2>

      {/* Employee Input Form */}
      <form onSubmit={handleSubmit}>
        <table className="excel-table">
          <tbody>
            <tr>
              <th colSpan={4} className="excel-section-title">
                Employee Information
              </th>
            </tr>
            <tr>
              <th>Employee ID</th>
              <td>
                <input
                  type="text"
                  name="empId"
                  value={salary.empId}
                  onChange={handleChange}
                  onBlur={fetchEmployeeInfo}
                  required
                />
              </td>
              <th>Location</th>
              <td>
                <input type="text" name="location" value={salary.location} readOnly />
              </td>
            </tr>
            <tr>
              <th>Employee Name</th>
              <td>
                <input type="text" name="empName" value={salary.empName} readOnly />
              </td>
              <th>PF A/C</th>
              <td>
                <input type="text" name="pfNo" value={salary.pfNo} readOnly />
              </td>
            </tr>
            <tr>
              <th>Designation</th>
              <td>
                <input type="text" name="designation" value={salary.designation} readOnly />
              </td>
              <th>Bank A/C</th>
              <td>
                <input type="text" name="bankAccount" value={salary.bankAccount} readOnly />
              </td>
            </tr>
            <tr>
              <th>Date Of Joining</th>
              <td>
                <input type="text" name="doj" value={salary.doj} readOnly />
              </td>
              <th>UAN</th>
              <td>
                <input type="text" name="uanNumber" value={salary.uanNumber} readOnly />
              </td>
            </tr>
          </tbody>
        </table>

        {/* Salary Inputs */}
        <table className="excel-table">
          <tbody>
            <tr>
              <th>Yearly Salary</th>
              <td>
                <input
                  type="number"
                  name="yearSalary"
                  value={salary.yearlySalary}
                  onChange={handleChange}
                  required
                />
              </td>
              <th>Month & Year</th>
              <td>
                <input
                  type="text"
                  name="salaryMonth"
                  placeholder="e.g. June-2025"
                  value={salary.salaryMonth}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <th>Available Calendar Days</th>
              <td>
                <input
                  type="number"
                  name="daysInMonth"
                  value={salary.daysInMonth}
                  onChange={handleChange}
                  required
                />
              </td>
              <th>Payable Days</th>
              <td>
                <input
                  type="number"
                  name="daysPayable"
                  value={salary.daysPayable}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <th>Loss Of Pay Days</th>
              <td>
                <input type="number" name="lop" value={salary.lop} readOnly />
              </td>
            </tr>
          </tbody>
        </table>

        <button type="submit" className="excel-submit-btn">
         Preview Payslip
        </button>
      </form>

      {/* Backend Response */}
      {result && (
        <div className="excel-result">
          <div className="excel-side-by-side">
            {/* Earnings */}
            <table className="excel-table half">
              <thead>
                <tr>
                  <th colSpan={3} className="excel-section-title">
                    Earnings
                  </th>
                </tr>
                <tr>
                  <th>Component</th>
                  <th>Actual (₹)</th>
                  <th>Current (₹)</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(result.earnings).map(([key, value]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{value.actual}</td>
                    <td>{value.current}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Deductions */}
            <table className="excel-table half">
              <thead>
                <tr>
                  <th colSpan={2} className="excel-section-title">
                    Deductions
                  </th>
                </tr>
                <tr>
                  <th>Component</th>
                  <th>Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(result.deductions).map(([key, value]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <table className="excel-table summary">
            <tbody>
              <tr>
                <th>Gross Salary</th>
                <td>
                  Actual: ₹{result.grossSalary["Gross Salary"].actual} <br />
                  Current: ₹{result.grossSalary["Gross Salary"].current}
                </td>
              </tr>
              <tr>
                <th>Total Deductions</th>
                <td>{result.totalDeductions}</td>
              </tr>
              <tr>
                <th>Net Payable Amount (in INR)</th>
                <td>{result.netPayable}</td>
              </tr>
            </tbody>
          </table>

          <button
            className="excel-submit-btn"
            onClick={() => alert("Successfully Generated Salary")}
          >
            Generate Final Payslip
          </button>
        </div>
      )}
    </div>
     </div>
  );
};

export default AddSalary;
