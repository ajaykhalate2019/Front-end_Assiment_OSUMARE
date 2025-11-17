import React, { useEffect, useRef } from "react";
import "../../styles/ThankYouCard.css";
import { useSubmissions } from "../../context/SubmissionsContext";

function ThankYouCard({ formData, onClose }) {
  const { addSubmission } = useSubmissions();
  const hasSubmitted = useRef(false);

  useEffect(() => {
    // Save submission only once when ThankYouCard is first shown
    if (!hasSubmitted.current) {
      addSubmission(formData);
      hasSubmitted.current = true;
    }
  }, [formData, addSubmission]);

  const handleDone = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <div className="thankyou-box">
      <div className="heart">❤️</div>

      <h2 className="title">Thank you for connect with us.</h2>

      <p className="subtitle">Our team will contacting with you soon</p>

      <button className="done-btn" onClick={handleDone}>Done</button>
    </div>
  );
}
export default ThankYouCard;