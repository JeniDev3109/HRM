// src/Pages/UpdateExperienceDetails.js
import React, { useEffect, useState } from "react";
import { Row, Col, Input, Button, Spin, message } from "antd";
import axios from "axios";
import "../Css/ExperienceDetails.css";

const UpdateExperienceDetails = ({ empId }) => {
  const [data, setData] = useState({
    empId: "",
    overallExperience: "",
    previousCompanyName: "",
    previousOrgEmploymentDuration: "",
    previousOrgJoiningDate: "",
    previousOrgRelievingDate: "",
    previousOrgDesignation: ""
  });
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    if (!empId || !token) return;
    const load = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8080/api/employee/get-experience/${empId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(prev => ({ ...prev, ...(res.data || {}), empId }));
      } catch (e) {
        console.error(e);
        message.destroy();
        message.error("Failed to fetch experience details.");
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
        `http://localhost:8080/api/employee/experience/update/${empId}`,
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      message.destroy();
      message.success("Experience details updated successfully");
    } catch (e) {
      console.error(e);
      message.destroy();
      message.error("Failed to update experience details");
    }
  };

  const render = (label, key, readOnly = false) => (
    <Col span={8} key={key}>
      <div className="input-container-experience">
        <label className="input-label-experience">{label}</label>
        <Input
          value={data[key] || ""}
          onChange={onChange(key)}
          readOnly={readOnly}
        />
      </div>
    </Col>
  );

  return (
    <div className="experience-details-form" style={{ padding: 20 }}>
      {loading ? (
        <Spin tip="Loading..." />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {render("Employee ID", "empId", true)}
            {render("Overall Experience", "overallExperience")}
            {render("Previous Company Name", "previousCompanyName")}
            {render(
              "Previous Org Employment Duration",
              "previousOrgEmploymentDuration"
            )}
            {render("Previous Org Joining Date", "previousOrgJoiningDate")}
            {render("Previous Org Relieving Date", "previousOrgRelievingDate")}
            {render("Previous Org Designation", "previousOrgDesignation")}
          </Row>
          <Button type="primary" onClick={save} style={{ marginTop: 16 }}>
            Update Experience
          </Button>
        </>
      )}
    </div>
  );
};

export default UpdateExperienceDetails;
