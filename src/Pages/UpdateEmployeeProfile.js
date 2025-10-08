// src/Pages/UpdateEmployeeProfile.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, Card, message, Spin } from "antd";
import axios from "axios";
import "../Css/EmployeeProfile.css"; // reuse the same header styles
import UpdatePersonalDetails from "./UpdatePersonalDetails";
import UpdateQualificationDetails from "./UpdateQualificationDetails";
import UpdateExperienceDetails from "./UpdateExperienceDetails";
import UpdateProfileImage from "./UpdateProfileImage";

const { TabPane } = Tabs;

const UpdateEmployeeProfile = () => {
  const { empId } = useParams();
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(null);
  const [name, setName] = useState(localStorage.getItem("name") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      message.error("No token found. Please log in again.");
      navigate("/login");
      return;
    }
    if (!empId) return;

    const fetchProfileImage = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8080/api/profile-image/get/${empId}`,
          { headers: { Authorization: `Bearer ${token}` }, responseType: "arraybuffer" }
        );
        const base64 = btoa(
          new Uint8Array(res.data).reduce((d, b) => d + String.fromCharCode(b), "")
        );
        setProfileImage(`data:image/jpeg;base64,${base64}`);
      } catch (e) {
        // Non-blocking
        console.warn("Profile image not available");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileImage();
  }, [empId, navigate]);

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

            <UpdateProfileImage empId={empId} currentName={name} />

          </div>
          <div className="profile-right">
            <p><strong>Employee ID:</strong> {empId}</p>
            <p><strong>Name:</strong> {name}</p>
            {/* <p><strong>Role:</strong> {role}</p> */}
          </div>
        </div>
      </Card>

      <Card className="profile-tabs-card">
        {loading ? (
          <Spin tip="Loading..." />
        ) : (
          <Tabs defaultActiveKey="1" type="card">
            <TabPane tab="Update Personal Details" key="1">
              <UpdatePersonalDetails empId={empId} />
            </TabPane>
            <TabPane tab="Update Qualification Details" key="2">
              <UpdateQualificationDetails empId={empId} />
            </TabPane>
            <TabPane tab="Update Experience Details" key="3">
              <UpdateExperienceDetails empId={empId} />
            </TabPane>
          </Tabs>
        )}
      </Card>
    </div>
  );
};

export default UpdateEmployeeProfile;
