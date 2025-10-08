// src/Pages/NewRegister.js
import React, { useState } from "react";
import { Row, Col, Input, Button, Tabs, Upload, message, DatePicker } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import "../Css/PersonalDetails.css";
import "../Css/QualificationDetails.css";
import "../Css/ExperienceDetails.css";

const { TabPane } = Tabs;

const NewRegister = () => {
  const [formData, setFormData] = useState({
    // User
    username: "",
    password: "",
    empId: "",

    // Personal
    firstName: "",
    lastName: "",
    salutation: "",
    gender: "",
    dob: "",
    age: "",
    presentAddress: "",
    permanentAddress: "",
    mobileNumber: "",
    officialMailId: "",
    personalMailId: "",
    designation: "",
    role: "",
    location: "",
    reportingManager: "",
    emergencyContactPerson: "",
    emergencyContactNumber: "",
    fatherName: "",
    motherName: "",
    aadharNumber: "",
    panNumber: "",
    uanNumber: "",
    profileImage: "",

    // Qualification
    sslcSchoolName: "",
    sslcYearOfPassing: "",
    hscSchoolName: "",
    hscYearOfPassing: "",
    ugDegree: "",
    ugStream: "",
    ugYearOfPassing: "",
    ugCgpa: "",
    pgDegree: "",
    pgStream: "",
    pgYearOfPassing: "",
    pgCgpa: "",

    // Experience
    overallExperience: "",
    previousCompanyName: "",
    previousOrgEmploymentDuration: "",
    previousOrgJoiningDate: "",
    previousOrgRelievingDate: "",
    previousOrgDesignation: "",
  });

  const onChange = (key) => (e) => {
    setFormData({ ...formData, [key]: e.target.value });
  };

  const onDateChange = (key) => (date, dateString) => {
    setFormData({ ...formData, [key]: dateString });
  };

  // Upload → keep file object in state
  const onUpload = ({ file }) => {
    setFormData({ ...formData, profileImage: file });
  };

  // Validation
  const isPersonalComplete = () => {
    const required = ["username", "password"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  const isQualificationComplete = () => {
    const required = ["sslcSchoolName"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  const isExperienceComplete = () => {
    const required = ["overallExperience"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  const allComplete = isPersonalComplete() && isQualificationComplete() && isExperienceComplete();

  const submit = async () => {
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null && formData[key] !== "") {
          data.append(key, formData[key]);
        }
      });

      const res = await axios.post("http://localhost:8080/api/inbox/submit", 
        data, 
        //{
      //   headers: { "Content-Type": "multipart/form-data" },
      // }
    );

      message.success(res.data.message || "Registration successful!");
    } catch (e) {
      console.error(e);
      message.error("Failed to register new employee: " + (e.response?.data?.message || e.message));
    }
  };

  const renderInput = (label, key, readOnly = false, required = true) => (
    <Col span={8} key={key}>
      <div className="input-container-personal">
        <label className="input-label-personal">
          {label} {required && <span style={{ color: "red" }}>*</span>}
          </label>
        <Input value={formData[key] || ""} onChange={onChange(key)} readOnly={readOnly} />
      </div>
    </Col>
  );

  return (
    <div className="personal-details-form" style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>New Employee Registration</h2>
      <Tabs defaultActiveKey="1">
        {/* Personal Tab */}
        <TabPane tab="Personal Details" key="1">
          <Row gutter={[16, 16]}>
            {renderInput("Username", "username")}
            {renderInput("Password", "password")}
            {renderInput("Employee ID", "empId")}
            {renderInput("First Name", "firstName")}
            {renderInput("Last Name", "lastName")}
            {renderInput("Salutation", "salutation")}
            {renderInput("Gender", "gender")}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Date of Birth
                  <span style={{ color: "red" }}>*</span>
                  </label>
                <DatePicker style={{ width: "100%" }} onChange={onDateChange("dob")} />
              </div>
            </Col>
            {renderInput("Age", "age")}
            {renderInput("Blood Group", "bloodGroup")}
            {renderInput("Marital Status", "maritalStatus")}
            {renderInput("Present Address", "presentAddress")}
            {renderInput("Permanent Address", "permanentAddress")}
            {renderInput("Mobile Number", "mobileNumber")}
            {renderInput("Official Mail ID", "officialMailId")}
            {renderInput("Personal Mail ID", "personalMailId")}
            {renderInput("Designation", "designation")}
            {renderInput("Role", "role")}
            {renderInput("Location", "location")}
            {renderInput("Reporting Manager", "reportingManager")}
            {renderInput("Emergency Contact Person", "emergencyContactPerson")}
            {renderInput("Emergency Contact Number", "emergencyContactNumber")}
            {renderInput("Father's Name", "fatherName")}
            {renderInput("Mother's Name", "motherName")}
            {renderInput("Aadhar Number", "aadharNumber")}
            {renderInput("PAN Number", "panNumber")}
            {renderInput("UAN Number", "uanNumber")}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">Profile Image</label>
                <Upload beforeUpload={() => false} onChange={onUpload} maxCount={1}>
                  <Button icon={<UploadOutlined />}>Upload</Button>
                </Upload>
              </div>
            </Col>
          </Row>
        </TabPane>

        {/* Qualification Tab */}
        <TabPane tab="Qualification Details" key="2">
          <Row gutter={[16, 16]}>
            {renderInput("SSLC School Name", "sslcSchoolName")}
            {renderInput("SSLC Year of Passing", "sslcYearOfPassing")}
            {renderInput("HSC School Name", "hscSchoolName")}
            {renderInput("HSC Year of Passing", "hscYearOfPassing")}
            {renderInput("UG Degree", "ugDegree")}
            {renderInput("UG Stream", "ugStream")}
            {renderInput("UG Year of Passing", "ugYearOfPassing")}
            {renderInput("UG CGPA", "ugCgpa")}
            {renderInput("PG Degree", "pgDegree")}
            {renderInput("PG Stream", "pgStream")}
            {renderInput("PG Year of Passing", "pgYearOfPassing")}
            {renderInput("PG CGPA", "pgCgpa")}
          </Row>
        </TabPane>

        {/* Experience Tab */}
        <TabPane tab="Experience Details" key="3">
          <Row gutter={[16, 16]}>
            {renderInput("Overall Experience", "overallExperience")}
            {renderInput("Previous Company Name", "previousCompanyName")}
            {renderInput("Previous Org Employment Duration", "previousOrgEmploymentDuration")}
            {renderInput("Previous Org Joining Date", "previousOrgJoiningDate")}
            {renderInput("Previous Org Relieving Date", "previousOrgRelievingDate")}
            {renderInput("Previous Org Designation", "previousOrgDesignation")}
          </Row>
        </TabPane>
      </Tabs>

      <Button type="primary" onClick={submit} style={{ marginTop: 20 }} disabled={!allComplete}>
        Register Employee
      </Button>
    </div>
  );
};

export default NewRegister;
