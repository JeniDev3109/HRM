// src/Pages/NewRegister.js
import React, { useState } from "react";
import { Row, Col, Input, Button, Tabs, Upload, message, DatePicker, Select } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import RedcloudLOGO from '../assets/RedcloudLOGO.png'; // ✅ import your logo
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
    maritalStatus: "",
    presentAddress: "",
    permanentAddress: "",
    mobileNumber: "",
    officialMailId: "",
    personalMailId: "",
    designation: "",
    role: "",
    location: "",
    reportingManager: "",
    // emergencyContactPerson: "",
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

  //Date of Birth

  // const onDateChange = (key) => (date, dateString) => {
  //   setFormData({ ...formData, [key]: dateString });
  // };

  const onDateChange = (key) => (date, dateString) => {
    if (key === "dob") {
      if (date) {
        const today = new Date();
        const birthDate = new Date(dateString);

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ) {
          age--;
        }

        setFormData({
          ...formData,
          dob: dateString,
          age: age.toString(),
        });
      }
    } else {
      setFormData({ ...formData, [key]: dateString });
    }
  };

  // Upload → keep file object in state
  const onUpload = ({ file }) => {
    setFormData({ ...formData, profileImage: file });
  };

  // Validation
  const isPersonalComplete = () => {
    const required = ["username", "password", "firstName", "lastName", "salutation", "gender", "age", "presentAddress", "permanentAddress", "mobileNumber", "personalMailId", "location", "emergencyContactNumber", "fatherName", "motherName", "aadharNumber", "panNumber", "uanNUmber"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  const isQualificationComplete = () => {
    const required = ["sslcSchoolName", "sslcYearOfPassing", "hscSchoolName", "hscYearOfPassing", "ugDegree", "ugStream", "ugYearOfPassing", "ugCgpa", "pgDegree", "pgStream", "pgYearOfPassing", "pgCgpa"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  const isExperienceComplete = () => {
    const required = ["overallExperience", "previousCompanyName", "previousOrgEmploymentDuration", "previousOrgJoiningDate", "previousOrgRelievingDate", "previousOrgDesignation"];
    return required.every((f) => formData[f] && formData[f].toString().trim() !== "");
  };

  //const allComplete = isPersonalComplete() && isQualificationComplete() && isExperienceComplete();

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
    <div className="personal-details-form" style={{ padding: 70 }}>

      <img src={RedcloudLOGO}
        alt="Logo"
        className="login-logo"
        onClick={() => navigate('/')}
      />

      <h2 style={{ marginBottom: 20, fontSize: 33 }}>New Employee Registration</h2>
      <Tabs defaultActiveKey="1">
        {/* Personal Tab */}
        <TabPane tab="Personal Details" key="1">
          <Row gutter={[16, 16]}>
            {renderInput("Username", "username")}
            {renderInput("Password", "password")}
            {renderInput("Employee ID", "empId", false, false)}

             <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Salutation <span style={{ color: "red" }}>*</span>
                </label>
                <Select
                  style={{ width: "100%" }}
                  value={formData.salutation}
                  onChange={(value) => setFormData({ ...formData, salutation: value })}
                  placeholder="Select salutation"
                >
                  <Select.Option value="Mr">Mr</Select.Option>
                  <Select.Option value="Miss">Miss</Select.Option>
                  <Select.Option value="Mrs">Mrs</Select.Option>
                </Select>
              </div>
            </Col>
            
            {renderInput("First Name", "firstName")}
            {renderInput("Last Name", "lastName")}
            {/* {renderInput("Salutation", "salutation")} */}

           

            {/* {renderInput("Gender", "gender")} */}

            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Gender <span style={{ color: "red" }}>*</span>
                </label>
                <Select
                  style={{ width: "100%" }}
                  value={formData.gender}
                  onChange={(value) => setFormData({ ...formData, gender: value })}
                  placeholder="Select Gender"
                >
                  <Select.Option value="Male">Male</Select.Option>
                  <Select.Option value="Female">Female</Select.Option>
                  <Select.Option value="Transgender">Transgender</Select.Option>
                </Select>
              </div>
            </Col>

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

            <div style={{
              width: "100%",
              height: "1px",
              backgroundColor: "#d9d9d9",
              margin: "20px 0"
            }} />


            {renderInput("Blood Group", "bloodGroup")}
            {/* {renderInput("Marital Status", "maritalStatus")} */}

            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Marital Status <span style={{ color: "red" }}>*</span>
                </label>
                <Select
                  style={{ width: "100%" }}
                  value={formData.maritalStatus}
                  onChange={(value) => setFormData({ ...formData, maritalStatus: value })}
                  placeholder="Select MaritalStatus"
                >
                  <Select.Option value="Married">Married</Select.Option>
                  <Select.Option value="Single">Single</Select.Option>
                </Select>
              </div>
            </Col>


            {renderInput("Present Address", "presentAddress")}
            {renderInput("Permanent Address", "permanentAddress")}
            {renderInput("Father's Name", "fatherName")}
            {renderInput("Mother's Name", "motherName")}
            {renderInput("Mobile Number", "mobileNumber")}
            {renderInput("Aadhar Number", "aadharNumber")}
            {renderInput("PAN Number", "panNumber")}
            {renderInput("UAN Number", "uanNumber")}
            {renderInput("Personal Mail ID", "personalMailId")}


            <div style={{
              width: "100%",
              height: "0.5px",
              backgroundColor: "#d9d9d9",
              margin: "20px 0"
            }} />


            {renderInput("Location", "location")}
            {renderInput("Emergency Contact Number", "emergencyContactNumber")}
            {/* {renderInput("Emergency Contact Person", "emergencyContactPerson")} */}
            {renderInput("Official Mail ID", "officialMailId", false, false)}
            {renderInput("Reporting Manager", "reportingManager", false, false)}
            {renderInput("Designation", "designation", false, false)}
            {renderInput("Role", "role", false, false)}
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
            {renderInput("UG Degree", "ugDegree")}
            {renderInput("PG Degree", "pgDegree")}

            {/* {renderInput("SSLC Year of Passing", "sslcYearOfPassing")} */}

            {/* SSLC Year Picker */}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  SSLC Year of Passing <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  picker="year"
                  style={{ width: "100%" }}
                  onChange={onDateChange("sslcYearOfPassing")}
                />
              </div>
            </Col>


            {renderInput("UG Stream", "ugStream")}
            {renderInput("PG Stream", "pgStream")}
            {renderInput("HSC School Name", "hscSchoolName")}


            {/* {renderInput("UG Year of Passing", "ugYearOfPassing")} */}

            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  UG Year of Passing <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  picker="year"
                  style={{ width: "100%" }}
                  onChange={onDateChange("ugYearOfPassing")}
                />
              </div>
            </Col>

            {/* {renderInput("PG Year of Passing", "pgYearOfPassing")} */}

            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  PG Year of Passing <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  picker="year"
                  style={{ width: "100%" }}
                  onChange={onDateChange("pgYearOfPassing")}
                />
              </div>
            </Col>

            {/* {renderInput("HSC Year of Passing", "hscYearOfPassing")} */}

            {/* HSC Year Picker */}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  HSC Year of Passing <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  picker="year"
                  style={{ width: "100%" }}
                  onChange={onDateChange("hscYearOfPassing")}
                />
              </div>
            </Col>


            {renderInput("UG CGPA", "ugCgpa")}
            {renderInput("PG CGPA", "pgCgpa")}
          </Row>
        </TabPane>

        {/* Experience Tab */}
        <TabPane tab="Experience Details" key="3">
          <Row gutter={[16, 16]}>
            {renderInput("Overall Experience", "overallExperience")}
            {/* {renderInput("Previous Org Joining Date", "previousOrgJoiningDate")} */}

            {/* Joining Date */}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Previous Org Joining Date <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  style={{ width: "100%" }}
                  onChange={onDateChange("previousOrgJoiningDate")}
                />
              </div>
            </Col>

            {renderInput("Previous Org Employment Duration", "previousOrgEmploymentDuration")}
            {renderInput("Previous Company Name", "previousCompanyName")}
            {/* {renderInput("Previous Org Relieving Date", "previousOrgRelievingDate")} */}

            {/* Relieving Date */}
            <Col span={8}>
              <div className="input-container-personal">
                <label className="input-label-personal">
                  Previous Org Relieving Date <span style={{ color: "red" }}>*</span>
                </label>
                <DatePicker
                  style={{ width: "100%" }}
                  onChange={onDateChange("previousOrgRelievingDate")}
                />
              </div>
            </Col>


            {renderInput("Previous Org Designation", "previousOrgDesignation")}
          </Row>
        </TabPane>
      </Tabs>

      <Button type="primary" onClick={submit} style={{ marginTop: 20 }}>
        Register Employee
      </Button>
    </div>
  );
};

export default NewRegister;
