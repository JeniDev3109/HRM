// src/Pages/QualificationDetails.js
import React, { useEffect, useState } from "react";
import { Input, Row, Col, Spin, message } from "antd";
import axios from "axios";
import "../Css/QualificationDetails.css";

const QualificationDetails = ({ empId }) => {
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
        .get(`http://localhost:8080/api/employee/get-qualification/${empId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          setFormData(response.data || {});
        })
        .catch((error) => {
          console.error("Error fetching qualification details:", error);
          message.destroy(); // clears old messages
          message.error("Failed to fetch qualification details.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [empId]);

  const renderInput = (label, value) => (
    <Col span={8} key={label}>
      <div className="input-container-qualify">
        <label className="input-label-qualify">{label}</label>
        <Input value={value || ""} readOnly />
      </div>
    </Col>
  );

  return (
    <div className="qualification-details-form">
      {loading ? (
        <Spin tip="Loading..." size="large" style={{ display: "flex", justifyContent: "center" }} />
      ) : (
        <Row gutter={[16, 16]}>
          {renderInput("Employee ID", formData.empId)}
          {renderInput("SSLC School Name", formData.sslcSchoolName)}
          {renderInput("SSLC Year of Passing", formData.sslcYearOfPassing)}
          {renderInput("HSC School Name", formData.hscSchoolName)}
          {renderInput("HSC Year of Passing", formData.hscYearOfPassing)}
          {renderInput("UG Degree", formData.ugDegree)}
          {renderInput("UG Stream", formData.ugStream)}
          {renderInput("UG Year of Passing", formData.ugYearOfPassing)}
          {renderInput("UG CGPA", formData.ugCgpa)}
          {renderInput("PG Degree", formData.pgDegree)}
          {renderInput("PG Stream", formData.pgStream)}
          {renderInput("PG Year of Passing", formData.pgYearOfPassing)}
          {renderInput("PG CGPA", formData.pgCgpa)}
        </Row>
      )}
    </div>
  );
};

export default QualificationDetails;
