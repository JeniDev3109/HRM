// src/Pages/EmployeeProfile.js

import React, { useEffect, useState } from "react";
import { Tabs, Card, message } from "antd";
import "../Css/EmployeeProfile.css";
import PersonalDetails from "./PersonalDetails";
import QualificationDetails from "./QualificationDetails";
import ExperienceDetails from "./ExperienceDetails";
import axios from "axios";

const { TabPane } = Tabs;

const EmployeeProfile = () => {
  const [empId, setEmpId] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    const storedEmpId = localStorage.getItem("empId");
    const storedName = localStorage.getItem("name");
    const storedRole = localStorage.getItem("role");

    if (storedEmpId) setEmpId(storedEmpId);
    if (storedName) setName(storedName);
    if (storedRole) setRole(storedRole);
  }, []);

  useEffect(() => {
    if (empId) {
      fetchProfileImage(empId);
    }
  }, [empId]);

  const fetchProfileImage = async (empId) => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        message.error("No token found. Please log in again.");
        return;
      }

      const response = await axios.get(
        `http://localhost:8080/api/profile-image/get/${empId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "arraybuffer", // Important for binary data
        }
      );

      // Convert image byte array to base64 string
      const base64Image = btoa(
        new Uint8Array(response.data)
          .reduce((data, byte) => data + String.fromCharCode(byte), "")
      );

      setProfileImage(`data:image/jpeg;base64,${base64Image}`);
    } catch (error) {
      console.error("Error fetching profile image:", error);
      message.error("Failed to fetch profile image.");
    }
  };

  return (
    <div className="employee-profile-container">
      <Card className="profile-header">
        <div className="profile-header-content">
          <div className="profile-left">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="profile-img" />
            ) : (
              <div className="profile-img-placeholder">No Image</div>
            )}
          </div>
          <div className="profile-right">
            <p>
              <strong>Employee ID:</strong> {empId}
            </p>
            <p>
              <strong>Name:</strong> {name}
            </p>
            <p>
              <strong>Role:</strong> {role}
            </p>
          </div>
        </div>
      </Card>

      <Card className="profile-tabs-card">
        <Tabs defaultActiveKey="1" type="card">
          <TabPane tab="Personal Details" key="1">
           <PersonalDetails empId={empId} role={role} />
          </TabPane>
          <TabPane tab="Qualification Details" key="2">
            <QualificationDetails empId={empId} role={role} />
          </TabPane>
          <TabPane tab="Experience Details" key="3">
            <ExperienceDetails empId={empId} role={role} />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default EmployeeProfile;
