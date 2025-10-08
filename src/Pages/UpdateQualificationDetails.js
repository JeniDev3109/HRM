// src/Pages/UpdateQualificationDetails.js
import React, { useEffect, useState } from "react";
import { Row, Col, Input, Button, Spin, message } from "antd";
import axios from "axios";
import "../Css/QualificationDetails.css";

const UpdateQualificationDetails = ({ empId }) => {
  const [data, setData] = useState({
    empId: "",
    sslcSchoolName: "", sslcYearOfPassing: "",
    hscSchoolName: "", hscYearOfPassing: "",
    ugDegree: "", ugStream: "", ugYearOfPassing: "", ugCgpa: "",
    pgDegree: "", pgStream: "", pgYearOfPassing: "", pgCgpa: ""
  });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    if (!empId || !token) return;
    const load = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8080/api/employee/get-qualification/${empId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(prev => ({ ...prev, ...(res.data || {}), empId }));
      } catch (e) {
        console.error(e);
        message.destroy();
        message.error("Failed to fetch qualification details.");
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
        `http://localhost:8080/api/employee/qualification/update/${empId}`,
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      message.destroy();
      message.success("Qualification details updated successfully"); // ✅ only after update
    } catch (e) {
      console.error(e);
      message.destroy();
      message.error("Failed to update qualification details");
    }
  };

  const render = (label, key, readOnly = false) => (
    <Col span={8} key={key}>
      <div className="input-container-qualify">
        <label className="input-label-qualify">{label}</label>
        <Input
          value={data[key] || ""}
          onChange={onChange(key)}
          readOnly={readOnly}
        />
      </div>
    </Col>
  );

  return (
    <div className="qualification-details-form" style={{ padding: 20 }}>
      {loading ? (
        <Spin tip="Loading..." />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {render("Employee ID", "empId", true)}
            {render("SSLC School Name", "sslcSchoolName")}
            {render("SSLC Year of Passing", "sslcYearOfPassing")}
            {render("HSC School Name", "hscSchoolName")}
            {render("HSC Year of Passing", "hscYearOfPassing")}
            {render("UG Degree", "ugDegree")}
            {render("UG Stream", "ugStream")}
            {render("UG Year of Passing", "ugYearOfPassing")}
            {render("UG CGPA", "ugCgpa")}
            {render("PG Degree", "pgDegree")}
            {render("PG Stream", "pgStream")}
            {render("PG Year of Passing", "pgYearOfPassing")}
            {render("PG CGPA", "pgCgpa")}
          </Row>
          <Button type="primary" onClick={save} style={{ marginTop: 16 }}>
            Update Qualification
          </Button>
        </>
      )}
    </div>
  );
};

export default UpdateQualificationDetails;
