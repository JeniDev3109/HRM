import React from "react";
import { Button, message } from "antd";

const TestMessage = () => {
  const showMessage = () => {
message.success("Employee form is updated by Admin");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <Button type="primary" onClick={showMessage}>
        Test Message
      </Button>
    </div>
  );
};

export default TestMessage;
