// // src/Pages/SettlementPage.js
// import React, { useState } from "react";
// import axios from "axios";
// import "../Css/AddSalary.css";
// import RedcloudLOGO from "../assets/RedcloudLOGO.png";
// import { useNavigate } from "react-router-dom";

// const SettlementPage = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     empId: "",
//     empName: "",
//     location: "",
//     designation: "",
//     bankAccount: "",
//     pfNo: "",
//     uanNumber: "",
//     doj: "",
//     yearlySalary: "",
//     totalDaysPayable: "",
//     month: "",
//     year: "",
//   });

//   const [preview, setPreview] = useState(null);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   // ✅ Fetch employee details when empId is entered
//   const fetchEmployeeInfo = async () => {
//     if (!form.empId) return;
//     try {
//       const token = localStorage.getItem("authToken");
//       const response = await axios.get(
//         `http://localhost:8080/api/employees/bank-details/${form.empId}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setForm((prev) => ({ ...prev, ...response.data }));
//     } catch (err) {
//       console.error(err);
//       alert("❌ Failed to fetch employee info");
//     }
//   };

//   // ✅ Preview calculation
//   const handlePreview = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("authToken");
//       const payload = {
//         empId: form.empId,
//         empName: form.empName,
//         yearlySalary: Number(form.yearlySalary),
//         totalDaysPayable: Number(form.totalDaysPayable),
//         month: form.month,
//         year: Number(form.year),
//       };

//       const response = await axios.post(
//         "http://localhost:8080/api/settlement/calculate-and-save",
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setPreview(response.data);
//     } catch (err) {
//       console.error(err);
//       alert("❌ Error calculating settlement");
//     }
//   };

//   return (
//     <div>
//       <img
//         src={RedcloudLOGO}
//         alt="Logo"
//         className="attendance-logo"
//         onClick={() => navigate("/")}
//       />

//       <div className="excel-wrapper">
//         <h2><strong>Employee Settlement Calculator</strong></h2>

//         {/* Employee Info */}
//         <form onSubmit={handlePreview}>
//           <table className="excel-table">
//             <tbody>
//               <tr>
//                 <th colSpan={4} className="excel-section-title">
//                   Employee Information
//                 </th>
//               </tr>
//               <tr>
//                 <th>Employee ID</th>
//                 <td>
//                   <input
//                     type="text"
//                     name="empId"
//                     value={form.empId}
//                     onChange={handleChange}
//                     onBlur={fetchEmployeeInfo}
//                     required
//                   />
//                 </td>
//                 <th>Location</th>
//                 <td>
//                   <input type="text" name="location" value={form.location} readOnly />
//                 </td>
//               </tr>
//               <tr>
//                 <th>Employee Name</th>
//                 <td>
//                   <input type="text" name="empName" value={form.empName} readOnly />
//                 </td>
//                 <th>PF A/C</th>
//                 <td>
//                   <input type="text" name="pfNo" value={form.pfNo} readOnly />
//                 </td>
//               </tr>
//               <tr>
//                 <th>Designation</th>
//                 <td>
//                   <input type="text" name="designation" value={form.designation} readOnly />
//                 </td>
//                 <th>Bank A/C</th>
//                 <td>
//                   <input type="text" name="bankAccount" value={form.bankAccount} readOnly />
//                 </td>
//               </tr>
//               <tr>
//                 <th>Date Of Joining</th>
//                 <td>
//                   <input type="text" name="doj" value={form.doj} readOnly />
//                 </td>
//                 <th>UAN</th>
//                 <td>
//                   <input type="text" name="uanNumber" value={form.uanNumber} readOnly />
//                 </td>
//               </tr>
//             </tbody>
//           </table>

//           {/* Settlement Inputs */}
//           <table className="excel-table">
//             <tbody>
//               <tr>
//                 <th>Yearly Salary</th>
//                 <td>
//                   <input
//                     type="number"
//                     name="yearlySalary"
//                     value={form.yearlySalary}
//                     onChange={handleChange}
//                     required
//                   />
//                 </td>
//                 <th>Month</th>
//                 <td>
//                   <input
//                     type="text"
//                     name="month"
//                     placeholder="e.g. November"
//                     value={form.month}
//                     onChange={handleChange}
//                     required
//                   />
//                 </td>
//               </tr>
//               <tr>
//                 <th>Year</th>
//                 <td>
//                   <input
//                     type="number"
//                     name="year"
//                     placeholder="e.g. 2025"
//                     value={form.year}
//                     onChange={handleChange}
//                     required
//                   />
//                 </td>
//                 <th>Total Days Payable</th>
//                 <td>
//                   <input
//                     type="number"
//                     name="totalDaysPayable"
//                     value={form.totalDaysPayable}
//                     onChange={handleChange}
//                     required
//                   />
//                 </td>
//               </tr>
//             </tbody>
//           </table>

//           <button type="submit" className="excel-submit-btn">
//             Preview Settlement
//           </button>
//         </form>

//         {/* Preview Result */}
//         {preview && (
//           <div className="excel-result">
//             <table className="excel-table summary">
//               <tbody>
//                 {Object.entries(preview).map(([key, value]) => (
//                   <tr key={key}>
//                     <th>{key}</th>
//                     <td>{value}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             <button
//               className="excel-submit-btn"
//               onClick={() => alert("✅ Settlement Payslip Generated")}
//             >
//               Generate Final Settlement Payslip
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SettlementPage;
