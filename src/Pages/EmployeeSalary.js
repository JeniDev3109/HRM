// src/Pages/EmployeeSalary.js
import React, { useEffect, useState } from "react";
import { Card, Typography, Table, Button, message, Spin } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ Correct import
import logo from "../assets/RedcloudLOGO.png"; // ✅ Your company logo
import Signature from "../assets/Signature.png";
import SirSign from "../assets/SirSign.jpg";
import "../Css/EmployeeSalary.css";  // ✅ Import CSS
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo
import { useNavigate } from 'react-router-dom';



const { Title, Text } = Typography;

const EmployeeSalary = () => {
    const navigate = useNavigate();
  
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(false);

  const empId = localStorage.getItem("empId"); // ✅ Logged-in employee ID
  const empName = localStorage.getItem("name");
  const token = localStorage.getItem("authToken"); // ✅ JWT Token

  useEffect(() => {
    if (!empId) {
      message.error("Employee ID not found. Please log in again.");
      return;
    }
    fetchSalaryData();
  }, [empId]);

  // ✅ Format function
  const formatAmount = (value) => {
    if (value == null) return "-";
    return Math.round(value).toLocaleString("en-IN"); // ✅ Rounded + Indian commas
  };

  // ✅ Fetch salary details
  const fetchSalaryData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8080/api/salary/employee/${empId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSalaries(response.data);
    } catch (error) {
      if (error.response && error.response.status === 403) {
        message.error("Access denied. Please log in again.");
      } else {
        message.error("Failed to fetch salary details");
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ Download Payslip PDF
  const handleDownload = (salary) => {
    const doc = new jsPDF("p", "mm", "a4");
    doc.setFont("times");

    // ✅ Add Logo
    doc.addImage(logo, "PNG", 7, 10, 52, 22);

    // ✅ Company Header
    doc.setFontSize(13);
    doc.setFont("times", "bold");
    doc.text("Redcloud Soft Solutions Private Limited", 110, 17, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("times", "bold");
    doc.text(
      `Payslip for the month of ${salary.salaryMonth}`,
      113,
      23.5,
      { align: "center" }
    );

    // ✅ Employee Information Table
    autoTable(doc, {
      startY: 37,
      head: [[
        {
          content: "Associate Information",
          colSpan: 4,
          styles: {
            halign: "center",
            font: "times",
            fillColor: [200, 200, 200],
            textColor: "black",
            fontStyle: "bold",
            fontSize: 11,
          },
        },
      ]],
      body: [
        ["Employee Id", salary.empId || "-", "Location", salary.location || "-"],
        ["Employee Name", salary.empName || "-", "Bank A/C", salary.bankAccount || "-"],
        ["Designation", salary.designation || "-", "Status", salary.status || "Salary Credited"],
        ["Date Of Joining", salary.doj || "-", "Available Calendar Days", salary.daysInMonth || "-"],
        ["PF A/C", salary.pfNo || "-", "Paid Days", salary.daysPayable || "-"],
        ["UAN", salary.uanNumber || "-", "Loss Of Pay Days", salary.Lop || "0"],
      ],
      theme: "grid",
      styles: {
        fontSize: 8,
        fontStyle: "normal",
        lineWidth: 0.2,
        lineColor: [80, 80, 80],
        cellPadding: 2
      },
      margin: { left: 14, right: 14 },
      tableWidth: "auto",
    });


    let afterInfoY = doc.lastAutoTable.finalY + 10;

    // ✅ Earnings & Deductions Table
    autoTable(doc, {
      startY: afterInfoY,
      head: [
        [
          { content: "Earnings (INR)", colSpan: 3, styles: { halign: "center", font: "times", fillColor: [200, 200, 200], textColor: "black", fontStyle: "bold", fontSize: 10 } },
          { content: "Deductions (INR)", colSpan: 2, styles: { halign: "center", font: "times", fillColor: [200, 200, 200], textColor: "black", fontStyle: "bold", fontSize: 10 } },
        ],
        [
          { content: "Rate of Salary/Wages", styles: { halign: "center", font: "times", fillColor: [230, 230, 230], textColor: "black", fontStyle: "bold", fontSize: 9 } },
          { content: "Actual", styles: { halign: "center", font: "times", fillColor: [230, 230, 230], textColor: "black", fontStyle: "bold", fontSize: 9 } },
          { content: "Current", styles: { halign: "center", font: "times", fillColor: [230, 230, 230], textColor: "black", fontStyle: "bold", fontSize: 9 } },
          { content: "Deduction", styles: { halign: "center", font: "times", fillColor: [230, 230, 230], textColor: "black", fontStyle: "bold", fontSize: 9 } },
          { content: "Amount", styles: { halign: "center", font: "times", fillColor: [230, 230, 230], textColor: "black", fontStyle: "bold", fontSize: 9 } },
        ],

      ],
      body: [
        ["Basic", formatAmount(salary.basicActual), formatAmount(salary.basic), "PF", formatAmount(salary.pf)],
        ["House Rent Allowance", formatAmount(salary.hraActual), formatAmount(salary.hra), "VPF", formatAmount(salary.vpf)],
        ["Conveyance Allowance", formatAmount(salary.conveyanceActual), formatAmount(salary.conveyance), "ESI", formatAmount(salary.esi)],
        ["City Compensatory Allowance (CCA)", formatAmount(salary.ccaActual), formatAmount(salary.cca), "Professional Tax", formatAmount(salary.professionalTax)],
        ["Special Allowance", formatAmount(salary.specialAllowanceActual), formatAmount(salary.specialAllowance), "KCC", formatAmount(salary.kcc)],
        ["Medical Allowance", formatAmount(salary.medicalAllowanceActual), formatAmount(salary.medicalAllowance), "Income Tax", formatAmount(salary.incomeTax)],
        ["Car Fuel Reimbursement", formatAmount(salary.carFuelReimbursement), formatAmount(salary.incentive), "Loan Deduction", formatAmount(salary.loanDeduction)],
        ["Statutory Bonus", formatAmount(salary.statutoryBonus), formatAmount(salary.statutoryBonus), "Cab Deduction", formatAmount(salary.cabDeduction)],
        ["Incentive", formatAmount(salary.incentive), formatAmount(salary.incentive), "Food Deduction", formatAmount(salary.foodDeduction)],

        ["leave Encashment", formatAmount(salary.leaveEncashment), formatAmount(salary.incentive), "Insurance", formatAmount(salary.insurance)],
        ["Other Income", formatAmount(salary.otherIncome), formatAmount(salary.otherIncome), "Labour Welfare Fund	", formatAmount(salary.labourWelfareFund)],
        ["", , , "Other Deduction", formatAmount(salary.otherDeduction)],

      ],
      theme: "grid",
      styles: {
        fontSize: 8,
        fontStyle: "normal",
        lineWidth: 0.2,        // 🔹 make borders thicker
        lineColor: [80, 80, 80], // 🔹 darker gray (almost black)
        cellPadding: 2
      }, margin: { left: 14, right: 14 },
      tableWidth: "auto",   // ✅ keep width consistent
    });



    let afterEarningsY = doc.lastAutoTable.finalY + 18;

    // ✅ Summary Table
    autoTable(doc, {
      startY: afterEarningsY,
      head: [[
        { content: "Gross Salary", styles: { halign: "center", fillColor: [230, 230, 230], font: "times", textColor: "black", fontStyle: "bold" } },
        { content: formatAmount(salary.grossSalary), styles: { halign: "right", fillColor: [230, 230, 230], font: "times", textColor: "black", fontStyle: "bold" } },
        { content: "Total Deductions", styles: { halign: "center", fillColor: [230, 230, 230], font: "times", textColor: "black", fontStyle: "bold" } },
        { content: formatAmount(salary.totalDeductions), styles: { halign: "right", fillColor: [230, 230, 230], font: "times", textColor: "black", fontStyle: "bold" } },
      ]],
      body: [
        [
          { content: "Net Salary (INR)", colSpan: 3, styles: { halign: "center", fillColor: [200, 200, 200], font: "times", textColor: "black", fontStyle: "bold" } },
          { content: formatAmount(salary.netPayable), styles: { halign: "right", fillColor: [230, 230, 230], font: "times", textColor: "black", fontStyle: "bold" } },
        ]
      ],

      theme: "grid",
      styles: {
        fontSize: 8,
        fontStyle: "normal",
        lineWidth: 0.2,        // 🔹 make borders thicker
        lineColor: [80, 80, 80], // 🔹 darker gray (almost black)
        cellPadding: 2
      }, columnStyles: { 0: { cellWidth: 50 }, 1: { cellWidth: 40 }, 2: { cellWidth: 50 }, 3: { cellWidth: 40 } },
      margin: { left: 14, right: 14 },
      tableWidth: "auto",   // ✅ same width as others
    });


    // ✅ Footer info
    const finalY = doc.lastAutoTable.finalY || 75;
    doc.setFontSize(10);
    doc.setFont("times");
    doc.text(
      `Credited in ${salary.bankAccount || "XXXXXXX"} SB A/C with ${salary.bankName || "Bank"}`,
      14,
      finalY + 10
    );

    // Add signature image
    doc.addImage(SirSign, "PNG", 158, finalY + 8, 40, 20);
    doc.setFontSize(9);
    doc.text("Authorized Signatory", 160, finalY + 30);

    doc.text("173, TECCI Park, OMR, Sholinganallur, Chennai - 600119", 105, 282, { align: "center" });
    doc.setFontSize(8);
    doc.text("This is a system-generated payslip and confidential", 105, 290, { align: "center" });

    // ✅ Save
    doc.save(`Payslip_${salary.empId}_${salary.salaryMonth}.pdf`);
  };

  // ✅ Table columns
  const columns = [
    { title: "Month", dataIndex: "salaryMonth", key: "salaryMonth" },
    { title: "PF Number", dataIndex: "pfNo", key: "pfNo" },
    { title: "UAN Number", dataIndex: "uanNumber", key: "uanNumber" },
    { title: "Total Days", dataIndex: "daysInMonth", key: "daysInMonth" },
    { title: "Days Worked", dataIndex: "daysPayable", key: "daysPayable" },
    { title: "Gross Salary", dataIndex: "grossSalary", key: "grossSalary", render: (val) => formatAmount(val) },
    { title: "Deductions", dataIndex: "totalDeductions", key: "totalDeductions", render: (val) => formatAmount(val) },
    { title: "Net Payable", dataIndex: "netPayable", key: "netPayable", render: (val) => formatAmount(val) },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          className="salary-download-btn"
          onClick={() => handleDownload(record)}
        >
          Download Payslip
        </Button>
      ),
    },
  ];

  return (
    <div>
      <img src={RedcloudLOGO}
        alt="Logo"
        className="salary-logo"
        onClick={() => navigate('/')}
      />
      <Title level={3} className="salary-title">Employee Salary Details</Title>

      <Card className="salary-card">

        <div><Text strong>Employee ID : </Text> {empId}</div>
        <div><Text strong>Employee Name : </Text> {empName}</div>
        <br /><br />

        {loading ? (
          <Spin size="large" />
        ) : (
          <Table
            className="salary-table"
            columns={columns}
            dataSource={salaries}
            rowKey="id"
            pagination={{ pageSize: 15 }}
            bordered
          />
        )}
      </Card>
    </div>
  );
};

export default EmployeeSalary;
