// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import LoginPage from './Pages/LoginPage';
import EmployeePage from './Pages/EmployeePage';
import ProtectedRoute from './components/ProtectedRoute';
import Attendance from './Pages/Attendance';
import AttendanceDetails from './Pages/AttendanceDetails';
import EmployeeProfile from './Pages/EmployeeProfile';
import EmployeeAttendance from './Pages/EmployeeAttendance';
import EmployeeForm from './Pages/EmployeeForm';
import UpdateEmployeeProfile from "./Pages/UpdateEmployeeProfile";
import TestMessage from './Pages/TestMessage';
import UpdateAttendance from './Pages/UpdateAttendance';
import EmployeeSalary from './Pages/EmployeeSalary';
import AddSalary from './Pages/AddSalary';
import NewRegister from './Pages/NewRegister';
import MainPage from './Pages/MainPage';
import Inbox from './Pages/Inbox';
// import SettlementSalary from './Pages/SettlementSalary';
// import SettlementPayroll from './Pages/SettlementPayroll';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/employeeattendance" element={<AttendanceDetails />} />
        <Route path="/employeeprofile" element={<EmployeeProfile />} />
        <Route path="/myattendance" element={<EmployeeAttendance />} />
        <Route path="/updateemployeedetails" element={<EmployeeForm />} />
        <Route path="/update-employee/:empId" element={<UpdateEmployeeProfile />} />
        <Route path="/test-message" element={<TestMessage />} />
        <Route path="/update-attendance-details" element={<UpdateAttendance />} />
        <Route path="/employeesalary" element={<EmployeeSalary />} />
        <Route path="/addsalary" element={<AddSalary />} />
        <Route path="/new-register" element={<NewRegister />} />
        <Route path="/mainpage" element={<MainPage />} />
        <Route path="/inbox" element={<Inbox />} />
        {/* <Route path="/settlement" element={<SettlementSalary />} />
        <Route path="/allsettlementpayroll" element={<SettlementPayroll />} /> */}










        <Route
          path="/employee"
          element={
            <ProtectedRoute>
              <EmployeePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
