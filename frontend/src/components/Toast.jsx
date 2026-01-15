import { RxCross1 } from "react-icons/rx";

import React, { useState, useEffect } from "react";
import "./Toast.css"; // Import the CSS for styling

const Toast = ({ message, onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onClose();
    }, 3000); // Automatically close the toast after 5 seconds

    return () => clearTimeout(timer); // Clean up timer on component unmount
  }, [onClose]);

  return (
    visible && (
      <div className="toast">
        <span>{message}</span>
        <button className="close-btn" onClick={() => { setVisible(false); onClose(); }} style={{fontSize:"15px",marginLeft:"20px"}}>
          <RxCross1></RxCross1>
        </button>
      </div>
    )
  );
};

export default Toast;
