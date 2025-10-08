// src/Pages/EmployeeForm.js
import React, { useEffect, useState } from "react";
import { Form, Select, Button, message, Spin, Typography } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Css/EmployeeForm.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo


const { Option } = Select;
const { Title, Text } = Typography;

const EmployeeForm = () => {
  const [employeeIds, setEmployeeIds] = useState([]);
  const [selectedEmpId, setSelectedEmpId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const loggedInEmpId = localStorage.getItem("empId");
  const loggedInName = localStorage.getItem("name");

  useEffect(() => {
    const fetchEmployeeIds = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        if (!token) {
          message.error("You are not logged in. Redirecting to login...");
          setLoading(false);
          navigate("/login");
          return;
        }

        const response = await axios.get("http://localhost:8080/api/employee/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setEmployeeIds(response.data);
      } catch (error) {
        console.error("Error fetching employee IDs:", error);
        message.error("Failed to fetch employee IDs. Make sure you are authorized.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployeeIds();
  }, [navigate]);

  const handleSubmit = () => {
    if (!selectedEmpId) {
      message.warning("Please select an Employee ID");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate(`/update-employee/${selectedEmpId}`);
    }, 1000);
  };

  return (
    <div>
      {/* <img src={RedcloudLOGO} 
           alt="Logo" 
           className="form-logo"
           onClick={() => navigate('/')}
            /> */}

      <div className="employee-form-page">

        <div className="employee-form-container">
          {/* Show Logged-in Employee */}
          <div className="employee-info-box">
            <Title level={3} className="employee-form-title">Admin ID - {loggedInEmpId}</Title>        
            {/* <Text>Employee ID: <b>{loggedInEmpId}</b></Text>
            <br />
            <Text>Name: <b>{loggedInName}</b></Text> */}
          </div>

          {/* Admin Form Heading */}
          {/* <Title level={3} className="employee-form-title">Admin Form</Title>
      <p className="employee-form-subtitle">Please select the Employee</p> */}

          {submitting ? (
            <div className="employee-form-loading">
              <Spin tip="Loading Employee Page..." size="large" />
            </div>
          ) : (
            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item label="Select Employee ID" required>
                {loading ? (
                  <Spin tip="Loading employee IDs..." />
                ) : (
                  <Select
                    placeholder=""
                    onChange={(value) => setSelectedEmpId(value)}
                    allowClear
                  >
                    {employeeIds.map((emp) => (
                      <Option key={emp.empId} value={emp.empId}>
                        {emp.empId} - {emp.empName}
                      </Option>
                    ))}
                  </Select>
                )}
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Submit
                </Button>
              </Form.Item>
            </Form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;
