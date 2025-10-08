import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import {
  HistoryOutlined,
  LogoutOutlined,
  CloudDownloadOutlined,
  ScheduleOutlined,
  TeamOutlined,
  CreditCardOutlined,
  LockOutlined,
  BankOutlined,
  ClockCircleOutlined,
  UserOutlined,
  DashboardTwoTone,
  SnippetsOutlined,
} from '@ant-design/icons';
import { useNavigate, Outlet } from 'react-router-dom';
import { clearAuthToken } from '../utils/auth';
import '../Css/EmployeePage.css';
import Dashboard from './Dashboard';
import RedcloudLOGO from '../assets/RedcloudLOGO.png'; // ✅ import your logo

const { Title } = Typography;
const { Header, Content, Sider } = Layout;

const EmployeePage = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // role stored at login: "Admin" or "Employee"

  const handleLogout = () => {
    clearAuthToken();
    localStorage.removeItem("empId");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    navigate('/login');
  };

  // Base menu items (common for all roles)
  const menuItems = [
     {
      key: "dashboard",
      icon: <DashboardTwoTone />,
      label: "Dashboard",
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/employeeprofile'),
    },
    {
      key: 'attendance',
      icon: <ClockCircleOutlined  />,
      label: 'Attendance',
      onClick: () => navigate('/attendance'),
    },
    {
      key: 'history',
      icon: <SnippetsOutlined />,
      label: 'Time Sheet',
      onClick: () => navigate('/myattendance'),
    },
     {
      key: 'salary',
      icon: <CreditCardOutlined />,
      label: 'Payroll',   // ✅ Professional name
      onClick: () => navigate('/employeesalary'),
    },
  ];

  // Only add Admin menu if role === "Admin"
  if (role === "Admin") {
    menuItems.push({
      key: 'admin',
      icon: <LockOutlined style={{ fontSize: "16px" }} />,
      label: <span style={{ fontSize: "16px", fontWeight: "470" }}>Admin</span>,
      children: [
        {
          key: 'admin-details',
          icon: <CloudDownloadOutlined />,
          label: 'Inbox',
          onClick: () => navigate('/inbox'),
        },
         {
          key: 'admin-history',
          icon: <HistoryOutlined />,
          label: 'Overview',
          onClick: () => navigate('/employeeattendance'),
        },
        {
          key: 'admin-details',
          icon: <TeamOutlined />,
          label: 'Employee Profile',
          onClick: () => navigate('/updateemployeedetails'),
        },
        {
          key: 'admin-details',
          icon: <BankOutlined />,
          label: 'Confidential',
          onClick: () => navigate('/addsalary'),
        },
      ],
    });
  }

  // Logout button (always visible)
  menuItems.push({
    key: 'logout',
    icon: <LogoutOutlined />,
    label: 'Logout',
    danger: true,
    onClick: handleLogout,
  });

return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider theme="light" width={200} className="sidebar">
        <div className="logo">
          {/* <Title level={4} style={{ margin: "16px", color: "#1890ff" }}>
            Redcloud
          </Title> */}
          <img
            src={RedcloudLOGO}
            alt="RedCloud Logo"
            style={{ width: "190px", margin: "16px auto", display: "block", height: "50px" }}
          />
        </div>
        <Menu
          mode="inline"
          defaultSelectedKeys={["dashboard"]}
          items={menuItems}
          style={{ height: "100%", borderRight: 0 }}
        />
      </Sider>

      <Layout>
        {/* <Header style={{ background: "#fff", paddingLeft: "20px" }}>
          <Title level={3}>Welcome to Redcloud Dashboard</Title>
        </Header> */}

        {/* ✅ Directly render Dashboard.js inside Content */}
        <Content
          style={{
            margin: "24px 16px",
            padding: 24,
            background: "#fff",
          }}
        >
          <Dashboard />
        </Content>
      </Layout>
    </Layout>
  );
};

export default EmployeePage;
