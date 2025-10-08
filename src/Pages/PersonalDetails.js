import React, { useEffect, useState } from "react";
import { Input, Row, Col, message, Spin } from "antd";
import axios from "axios";
import "../Css/PersonalDetails.css";
//import { getAuthToken } from '../utils/auth';

const PersonalDetails = ({ empId }) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
      console.log("empId received:", empId); // Add this

     // const token = getAuthToken();

   const token = localStorage.getItem("authToken"); // Get token from localStorage
    console.log("Token:", token);


    if (!token) {
  message.error("No token found. Please log in again.");
  return; // stop here, don't call API
}

if (empId) {
  setLoading(true);
  axios
    .get(`http://localhost:8080/api/employee/get-personal/${empId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      setFormData(response.data || {});
    })
    .catch((error) => {
      if (error.response?.status === 401) {
        message.error("Unauthorized. Please log in again.");
      } else {
        message.error("Failed to fetch personal details.");
      }
    })
    .finally(() => {
      setLoading(false);
    });
}


  }, [empId]);

  // const renderInput = (label, value) => (
  //   <Col span={8} key={label}>
  //     <Input addonBefore={label} value={value || ""} readOnly />
  //   </Col>
  // );

  const renderInput = (label, value) => (
  <Col span={8} key={label}>
    <div className="input-container-personal">
      <label className="input-label-personal">{label}</label>
      <Input value={value || ""} readOnly />
    </div>
  </Col>
);

  return (
    <div className="personal-details-form" style={{ padding: "20px" }}>
      {loading ? (
        <Spin tip="Loading..." size="large" style={{ display: "flex", justifyContent: "center" }} />
      ) : (
        
        <Row gutter={[16, 16]}>
        {renderInput("Employee ID", formData.empId)}
        {/* {renderInput("Username", formData.username)} */}
        {renderInput("First Name", formData.firstName)}
        {renderInput("Last Name", formData.lastName)}
        {renderInput("Salutation", formData.salutation)}
        {renderInput("Gender", formData.gender)}
        {renderInput("Date of Birth", formData.dob)}
        {renderInput("Age", formData.age)}

        {renderInput("Present Address", formData.presentAddress)}
        {renderInput("Permanent Address", formData.permanentAddress)}
        {renderInput("Mobile Number", formData.mobileNumber)}
        {renderInput("Official Mail ID", formData.officialMailId)}
        {renderInput("Personal Mail ID", formData.personalMailId)}

        {renderInput("Designation", formData.designation)}
        {renderInput("Role", formData.role)}
        {renderInput("Location", formData.location)}
        {renderInput("Reporting Manager", formData.reportingManager)}

        {renderInput("Emergency Contact Person", formData.emergencyContactPerson)}
        {renderInput("Emergency Contact Number", formData.emergencyContactNumber)}

        {renderInput("Father's Name", formData.fatherName)}
        {renderInput("Mother's Name", formData.motherName)}

        {renderInput("Aadhar Number", formData.aadharNumber)}
        {renderInput("PAN Number", formData.panNumber)}
        {renderInput("UAN Number", formData.uanNumber)}
        </Row>

      )}
    </div>
  );
};

export default PersonalDetails;
