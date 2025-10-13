import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/Inbox.css";
import RedcloudLOGO from '../assets/RedcloudLOGO.png';  // ✅ Import your logo
import { useNavigate } from 'react-router-dom';



const Inbox = () => {
    const navigate = useNavigate();
  
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState("");

  const fetchPending = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/inbox/pending");
      setRequests(res.data || []); // ✅ directly use res.data (not res.data.data)
    } catch (err) {
      setMessage("Error fetching pending requests");
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleApprove = async (id) => {
    try {
      const res = await axios.post(`http://localhost:8080/api/inbox/${id}/approve`);
      setMessage(res.data.message || "Approved successfully");
      fetchPending();
    } catch (err) {
      setMessage("Error approving request");
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await axios.post(`http://localhost:8080/api/inbox/${id}/reject`);
      setMessage(res.data.message || "Rejected successfully");
      fetchPending();
    } catch (err) {
      setMessage("Error rejecting request");
    }
  };

  return (
    <div className="inbox-container">
      <img src={RedcloudLOGO} 
           alt="Logo" 
           className="inbox-logo"
           onClick={() => navigate('/')}
            />
      <h2><strong>Pending Registration Requests</strong></h2>
      {message && <p className="inbox-message"><b>{message}</b></p>}
      <table className="inbox-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Username</th>
            <th>Name</th>
            {/* <th>profileImage</th> */}
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.length > 0 ? (
            requests.map((req) => (
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.empId}</td>
                <td>{req.username}</td>
                <td>{req.name}</td>
                {/* <td>{req.profileImage}</td> */}
                <td>
                  <span className={`status ${req.status.toLowerCase()}`}>
                    {req.status}
                  </span>
                </td>
                <td>
                  <button className="approve-btn" onClick={() => handleApprove(req.id)}>Approve</button>
                  <button className="reject-btn" onClick={() => handleReject(req.id)}>Reject</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No pending requests</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Inbox;
