// src/Pages/UpdatePersonalDetails.js
import React, { useEffect, useState } from "react";
import { Row, Col, Input, Button, Spin, message } from "antd";
import axios from "axios";
import "../Css/PersonalDetails.css";

const UpdatePersonalDetails = ({ empId }) => {
  const [data, setData] = useState({
    empId: "", firstName: "", lastName: "", salutation: "", gender: "",
    dob: "", age: "", presentAddress: "", permanentAddress: "",
    mobileNumber: "", officialMailId: "", personalMailId: "",
    designation: "", role: "", location: "", reportingManager: "",
    emergencyContactPerson: "", emergencyContactNumber: "",
    fatherName: "", motherName: "", aadharNumber: "",
    panNumber: "", uanNumber: ""
  });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    if (!empId || !token) return;
    const load = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8080/api/employee/get-personal/${empId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(prev => ({ ...prev, ...(res.data || {}), empId }));
      } catch (e) {
        console.error(e);
        message.destroy();
        message.error("Failed to fetch personal details.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [empId, token]);

  const onChange = (key) => (e) =>
    setData({ ...data, [key]: e.target.value });

  const save = async () => {
    try {
      await axios.put(
        `http://localhost:8080/api/employee/personal/update/${empId}`,
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      message.destroy();
      message.success("Employee form is updated by Admin"); // ✅ only after update
    } catch (e) {
      console.error(e);
      message.destroy();
      message.error("Failed to update personal details");
    }
  };

  const render = (label, key, readOnly = false) => (
    <Col span={8} key={key}>
      <div className="input-container-personal">
        <label className="input-label-personal">{label}</label>
        <Input
          value={data[key] || ""}
          onChange={onChange(key)}
          readOnly={readOnly}
        />
      </div>
    </Col>
  );

  return (
    <div className="personal-details-form" style={{ padding: 20 }}>
      {loading ? (
        <Spin tip="Loading..." />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {render("Employee ID", "empId", true)}
            {render("First Name", "firstName")}
            {render("Last Name", "lastName")}
            {render("Salutation", "salutation")}
            {render("Gender", "gender")}
            {render("Date of Birth", "dob")}
            {render("Age", "age")}
            {render("Present Address", "presentAddress")}
            {render("Permanent Address", "permanentAddress")}
            {render("Mobile Number", "mobileNumber")}
            {render("Official Mail ID", "officialMailId")}
            {render("Personal Mail ID", "personalMailId")}
            {render("Designation", "designation")}
            {render("Role", "role")}
            {render("Location", "location")}
            {render("Reporting Manager", "reportingManager")}
            {render("Emergency Contact Person", "emergencyContactPerson")}
            {render("Emergency Contact Number", "emergencyContactNumber")}
            {render("Father's Name", "fatherName")}
            {render("Mother's Name", "motherName")}
            {render("Aadhar Number", "aadharNumber")}
            {render("PAN Number", "panNumber")}
            {render("UAN Number", "uanNumber")}
          </Row>
          <Button type="primary" onClick={save} style={{ marginTop: 16 }}>
            Update Personal
          </Button>
        </>
      )}
    </div>
  );
};

export default UpdatePersonalDetails;
