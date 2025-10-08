// src/Pages/LoginPage.js
import React from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import '../Css/LoginPage.css';
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo

const { Title } = Typography;

const LoginPage = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
  try {
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: values.username,
        password: values.password,
      }),
      credentials: 'include',
    });

    // If response is not ok (e.g., 401 Unauthorized), extract the text error message
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Login failed');
    }

    const data = await response.json();

    // if (data.accessToken) {
    //   localStorage.setItem('authToken', data.accessToken);
    //   message.success('Login successful!');
    //   navigate('/employee');
    if (data.accessToken) {
      localStorage.setItem('authToken', data.accessToken);
      localStorage.setItem('empId', data.empId);       // <-- Store empId
      localStorage.setItem('name', data.name);         // <-- Store name
      localStorage.setItem('role', data.role);
      message.success('Login successful!');
  navigate('/employee');
    } else {
      throw new Error('Login failed: Token not received.');
    }
  } catch (error) {
    console.error('Login Failed:', error);
    message.error(error.message || 'Please provide the correct credentials.');
  }
};


  return (
    <div className="login-container">
      <img src={RedcloudLOGO} 
           alt="Logo" 
           className="login-logo"
           onClick={() => navigate('/')}
            />
      <div className="login-box">
        <Title level={2} className="login-title">Login</Title>
        <Form
          name="loginForm"
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ username: '', password: '' }}
          >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please provide a username.' }]}
            >
          <Input placeholder="Enter your username" />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please provide a password.' }]}
            >
            <Input placeholder="Enter your password" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="loginpage-login-btn">
              Log In
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
