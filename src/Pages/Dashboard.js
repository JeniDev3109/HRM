import React, { useEffect, useState } from "react";
import { Calendar, Card, List } from "antd";
import { UserOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "../Css/Dashboard.css";

const Dashboard = () => {
  const [empId, setEmpId] = useState("");
  const [empName, setEmpName] = useState("");

  useEffect(() => {
    const storedEmpId = localStorage.getItem("empId");
    const storedEmpName = localStorage.getItem("name");

    if (storedEmpId) setEmpId(storedEmpId);
    if (storedEmpName) setEmpName(storedEmpName);
  }, []);

  const holidays = [
    { date: "2025-01-01", name: "New Year" },
    { date: "2025-01-14", name: "Pongal" },
    { date: "2025-03-08", name: "Mahashivratri" },
    { date: "2025-04-14", name: "Ambedkar Jayanti" },
    { date: "2025-08-15", name: "Independence Day" },
    { date: "2025-10-02", name: "Gandhi Jayanti" },
    { date: "2025-12-25", name: "Christmas" },
  ];

  return (
    <div className="dashboard-page">
      {/* 🟦 Welcome Header */}
      <header className="dashboard-welcome-header">
        <h1>
          👋 Welcome, <span className="emp-name">{empName || "Employee"}</span>
        </h1>
        <p>Have a productive day at work!</p>
      </header>

      {/* 🧑 Employee Info */}
      <section className="employee-info-section">
        <div className="employee-info-card">
          <UserOutlined className="employee-icon" />
          <div>
            <h2 className="employee-name">{empName || "Employee Name"}</h2>
            <p className="employee-id">Employee ID: {empId || "-"}</p>
          </div>
        </div>
      </section>

      {/* 🗓️ Main Content: Calendar & Holidays */}
      <div className="dashboard-main-content">
        {/* Left: Calendar */}
        <div className="calendar-section">
          <Card title="📅 Calendar" bordered={false}>
            <Calendar fullscreen={false} />
          </Card>
        </div>

        {/* Right: Holidays */}
        <div className="holidays-section">
          <Card title="🎉 Upcoming Holidays" bordered={false}>
            <List
              dataSource={holidays}
              renderItem={(item) => (
                <List.Item>
                  <div className="holiday-item">
                    <span className="holiday-name">{item.name}</span>
                    <span className="holiday-date">
                      {dayjs(item.date).format("DD MMM YYYY")}
                    </span>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
