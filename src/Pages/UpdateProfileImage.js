import React, { useState } from "react";
import { Upload, Button, message, Spin } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";

const UpdateProfileImage = ({ empId, currentName }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Always keep only 1 file
  const handleFileChange = ({ fileList }) => {
    if (fileList.length > 0) {
      setFile(fileList[0].originFileObj); // only first file
    } else {
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      message.warning("Please select an image first.");
      return;
    }

    const token = localStorage.getItem("authToken");
    const name = localStorage.getItem("name") || currentName;

    if (!token) {
      message.error("No token found. Please log in again.");
      return;
    }

    const formData = new FormData();
    formData.append("profileImage", file);
    formData.append("name", name);

    try {
      setLoading(true);
      await axios.put(
        `http://localhost:8080/api/profile-image/update/${empId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      message.success("Profile image updated successfully!");
      setFile(null); // clear selected file after upload

      // ✅ delay reload so success message is visible
       setTimeout(() => {
       window.location.reload();   // refresh page to fetch new image
        }, 1500);

    } catch (error) {
      console.error("Error updating profile image:", error);
      message.error("Failed to update profile image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Upload
        beforeUpload={() => false} // ✅ disable auto-upload
        onChange={handleFileChange}
        maxCount={1}                // ✅ allow only 1 file
        accept="image/*"            // ✅ only images
      >
        <Button icon={<UploadOutlined />}>Select Image</Button>
      </Upload>

      <Button
        type="primary"
        onClick={handleUpload}
        style={{ marginTop: 10 }}
        disabled={!file}
      >
        {loading ? <Spin size="small" /> : "Upload"}
      </Button>
    </div>
  );
};

export default UpdateProfileImage;
