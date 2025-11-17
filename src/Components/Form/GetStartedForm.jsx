import React, { useState } from "react";
import "../../styles/GetStartedForm.css";
import ThankYouCard from "./ThankYouCard";

function GetStartedForm({ onClose }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "female",
    language: {
      english: true,
      hindi: false,
      marathi: false,
    },
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [showThankYou, setShowThankYou] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLanguageChange = (lang) => {
    setFormData((prev) => ({
      ...prev,
      language: {
        ...prev.language,
        [lang.toLowerCase()]: !prev.language[lang.toLowerCase()],
      },
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDone = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowThankYou(true);
    }
  };

  if (showThankYou) {
    return <ThankYouCard formData={formData} onClose={onClose} />;
  }

  return (
    <div className="modal-box">
      <div className="header-row">
        <h2>Get Started Today!</h2>
        <span className="close-btn" onClick={onClose}>×</span>
      </div>

      <p className="subtitle">
        Fill in your details and take control of your tasks.
      </p>

      <div className="form-row">
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            placeholder="Enter your first name"
            value={formData.firstName}
            onChange={(e) => {
              handleInputChange("firstName", e.target.value);
              if (errors.firstName) setErrors({ ...errors, firstName: "" });
            }}
            className={errors.firstName ? "error-input" : ""}
          />
          {errors.firstName && <span className="error-message">{errors.firstName}</span>}
        </div>

        <div className="form-group">
          <label>Last Name *</label>
          <input
            type="text"
            placeholder="Enter your last name"
            value={formData.lastName}
            onChange={(e) => {
              handleInputChange("lastName", e.target.value);
              if (errors.lastName) setErrors({ ...errors, lastName: "" });
            }}
            className={errors.lastName ? "error-input" : ""}
          />
          {errors.lastName && <span className="error-message">{errors.lastName}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Gender</label>
        <div className="gender-row">
          <label className="radio-btn">
            <input
              type="radio"
              name="gender"
              checked={formData.gender === "male"}
              onChange={() => handleInputChange("gender", "male")}
            />
            <span>Male</span>
          </label>

          <label className="radio-btn">
            <input
              type="radio"
              name="gender"
              checked={formData.gender === "female"}
              onChange={() => handleInputChange("gender", "female")}
            />
            <span>Female</span>
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>Language</label>
        <div className="checkbox-list">
          {["English", "Hindi", "Marathi"].map((lang) => (
            <label key={lang} className="checkbox-btn">
              <input
                type="checkbox"
                checked={formData.language[lang.toLowerCase()]}
                onChange={() => handleLanguageChange(lang)}
              />
              <span>{lang}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Email Address *</label>
        <input
          type="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={(e) => {
            handleInputChange("email", e.target.value);
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
          className={errors.email ? "error-input" : ""}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label>Phone Number *</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={(e) => {
            const phoneValue = e.target.value.replace(/\D/g, '');
            handleInputChange("phone", phoneValue);
            if (errors.phone) setErrors({ ...errors, phone: "" });
          }}
          maxLength="10"
          className={errors.phone ? "error-input" : ""}
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}
      </div>

      <label className="tnc-row">
        <input type="checkbox" />
        <span>
          I agree to the <a href="#">terms and conditions</a>
        </span>
      </label>

      <button className="done-btn" onClick={handleDone}>Submit</button>
    </div>
  );
}

export default GetStartedForm;