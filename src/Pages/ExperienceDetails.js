// src/Pages/ExperienceDetails.js
import React, { useEffect, useState } from "react";
import { Input, Row, Col, Spin, message } from "antd";
import axios from "axios";
import "../Css/ExperienceDetails.css";

const ExperienceDetails = ({ empId }) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      message.error("No token found. Please log in again.");
      return;
    }

    if (empId) {
      setLoading(true);
      axios
        .get(`http://localhost:8080/api/employee/get-experience/${empId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          setFormData(response.data || {});
        })
        .catch((error) => {
          console.error("Error fetching experience details:", error);
          message.destroy(); // clears old messages
          message.error("Failed to fetch experience details.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [empId]);

  const renderInput = (label, value) => (
    <Col span={8} key={label}>
      <div className="input-container-experience">
        <label className="input-label-experience">{label}</label>
        <Input value={value || ""} readOnly />
      </div>
    </Col>
  );

  return (
    <div className="experience-details-form">
      {loading ? (
        <Spin tip="Loading..." size="large" style={{ display: "flex", justifyContent: "center" }} />
      ) : (
        <Row gutter={[16, 16]}>
          {renderInput("Employee ID", formData.empId)}
          {renderInput("Overall Experience", formData.overallExperience)}
          {renderInput("Previous Company Name", formData.previousCompanyName)}
          {renderInput("Previous Org Employment Duration", formData.previousOrgEmploymentDuration)}
          {renderInput("Previous Org Joining Date", formData.previousOrgJoiningDate)}
          {renderInput("Previous Org Relieving Date", formData.previousOrgRelievingDate)}
          {renderInput("Previous Org Designation", formData.previousOrgDesignation)}
        </Row>
      )}
    </div>
  );
};

export default ExperienceDetails;
