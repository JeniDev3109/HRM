// import React, { useEffect, useState } from "react";
// import { Card, Typography, Table, Button, message, Spin } from "antd";
// import { DownloadOutlined } from "@ant-design/icons";
// import axios from "axios";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import "../Css/SettlementPayroll.css";
// import RedcloudLOGO from "../assets/RedcloudLOGO.png";
// import logo from "../assets/RedcloudLOGO.png"; // ✅ Your company logo
// import Signature from "../assets/Signature.png";

// const { Title, Text } = Typography;

// const SettlementPayroll = () => {
//   const [settlements, setSettlements] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const token = localStorage.getItem("authToken"); // JWT token

//   useEffect(() => {
//     fetchSettlementData();
//   }, []);

//   // ✅ Format numbers with Indian commas
//   const formatAmount = (value) => {
//     if (value == null) return "-";
//     return Math.round(value).toLocaleString("en-IN");
//   };

//   // ✅ Fetch all settlements
//   const fetchSettlementData = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("http://localhost:8080/api/settlement/all", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setSettlements(response.data);
//     } catch (error) {
//       message.error("Failed to fetch settlement data");
//     } finally {
//       setLoading(false);
//     }
//   };

//  // ✅ Download Payslip PDF
//    const handleDownload = (salary) => {
//      const doc = new jsPDF("p", "mm", "a4");
//      doc.setFont("times");
 
//      // ✅ Add Logo
//      doc.addImage(logo, "PNG", 7, 10, 52, 22);
 
//      // ✅ Company Header
//      doc.setFontSize(13);
//      doc.setFont("times", "bold");
//      doc.text("Redcloud Soft Solutions Private Limited", 110, 17, { align: "center" });
 
//      doc.setFontSize(12);
//      doc.setFont("times", "bold");
//      doc.text(
//        `Payslip for the month of ${salary.salaryMonth}`,
//        113,
//        23.5,
//        { align: "center" }
//      );
 
//      // ✅ Employee Information Table
//     autoTable(doc, {
//   startY: 37,
//   head: [[
//     {
//       content: "Associate Information",
//       colSpan: 4,
//       styles: {
//         halign: "center",
//         font: "times",
//         fillColor: [200, 200, 200],
//         textColor: "black",
//         fontStyle: "bold",
//         fontSize: 11,
//       },
//     },
//   ]],
//   body: [
//     ["Employee Id", salary.empId || "-", "Location", salary.location || "-"],
//     ["Employee Name", salary.empName || "-", "Bank A/C", salary.bankAccount || "-"],
//     ["Designation", salary.designation || "-", "Status", "Salary Credited"],
//     ["Date Of Joining", salary.doj || "-", "Available Calendar Days", salary.daysInMonth || "-"],
//     ["PF A/C", salary.pfNo || "-", "Paid Days", salary.totalDaysPayable || "-"],
//     ["UAN", salary.uanNumber || "-", "Loss Of Pay Days", salary.lop || "0"],
//   ],
//   theme: "grid",
//   styles: {
//     fontSize: 8,
//     fontStyle: "normal",
//     lineWidth: 0.2,
//     lineColor: [80, 80, 80],
//     cellPadding: 2
//   },
//   margin: { left: 14, right: 14 },
//   tableWidth: "auto",
// });

 
 
//      let afterInfoY = doc.lastAutoTable.finalY + 10;

//     // Earnings Table
//     autoTable(doc, {
//       startY: afterInfoY,
//       head: [[
//         { content: "Settlement Calculation", colSpan: 2, styles: { halign: "center", fontStyle: "bold", fillColor: [200,200,200] } }
//       ]],
//       body: [
//         ["Monthly Salary", formatAmount(salary.monthlySalary)],
//         ["Per Day Salary", formatAmount(salary.perDaySalary)],
//         ["Full Month Amount", formatAmount(salary.fullMonthAmount)],
//         ["Extra Days Amount", formatAmount(salary.extraDaysAmount)],
//         ["Total Settlement Amount", formatAmount(salary.totalSettlementAmount)],
//       ],
//       theme: "grid",
//       styles: { fontSize: 9, cellPadding: 2 },
//     });

//     let afterEarningsY = doc.lastAutoTable.finalY + 20;

//     // Signature
//     doc.addImage(Signature, "PNG", 150, afterEarningsY, 40, 20);
//     doc.setFontSize(9);
//     doc.text("Authorized Signatory", 160, afterEarningsY + 22);

//     doc.text("173, TECCI Park, OMR, Sholinganallur, Chennai - 600119", 105, 282, { align: "center" });
//     doc.setFontSize(8);
//     doc.text("This is a system-generated settlement payslip and confidential", 105, 290, { align: "center" });

//     doc.save(`SettlementPayslip_${salary.empId}_${salary.month}_${salary.year}.pdf`);
//   };

//   const columns = [
//     { title: "Employee Id", dataIndex: "empId", key: "empId" },
//     { title: "Employee Name", dataIndex: "empName", key: "empName" },
//     { title: "Month", dataIndex: "month", key: "month" },
//     { title: "Year", dataIndex: "year", key: "year" },
//     { title: "Total Days Payable", dataIndex: "totalDaysPayable", key: "totalDaysPayable" },
//     { title: "Full Month Amount", dataIndex: "fullMonthAmount", key: "fullMonthAmount", render: (val) => formatAmount(val) },
//     { title: "Extra Days Amount", dataIndex: "extraDaysAmount", key: "extraDaysAmount", render: (val) => formatAmount(val) },
//     { title: "Total Settlement Amount", dataIndex: "totalSettlementAmount", key: "totalSettlementAmount", render: (val) => formatAmount(val) },
//     {
//       title: "Action",
//       key: "action",
//       render: (_, salary) => (
//         <Button type="primary" icon={<DownloadOutlined />} onClick={() => handleDownload(salary)}>
//           Download Payslip
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <div>
//       <img src={RedcloudLOGO} alt="Logo" className="settlement-logo" />
//       <Title level={3} className="settlement-title">Settlement Payroll</Title>

//       <Card className="settlement-card">
//         {loading ? (
//           <Spin size="large" />
//         ) : (
//           <Table
//             columns={columns}
//             dataSource={settlements}
//             rowKey="id"
//             pagination={{ pageSize: 15 }}
//             bordered
//           />
//         )}
//       </Card>
//     </div>
//   );
// };

// export default SettlementPayroll;
