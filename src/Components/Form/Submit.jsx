import React from "react";
import "../../styles/Submit.css";

function Submit({ formData, onClose }) {
  // Format languages array to string
  const formatLanguages = (languages) => {
    const selected = Object.entries(languages)
      .filter(([_, selected]) => selected)
      .map(([lang, _]) => lang.charAt(0).toUpperCase() + lang.slice(1));
    return selected.join(", ") || "None";
  };

  // Get full name
  const fullName = `${formData.firstName || ""} ${formData.lastName || ""}`.trim();

  return (
    <div className="submit-container">
      <div className="submit-box">
        <div className="submit-header">
          <h2>Submitted Data</h2>
          <span className="close-btn" onClick={onClose}>×</span>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" />
                </th>
                <th>Name</th>
                <th>Gender</th>
                <th>Language</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <input type="checkbox" />
                </td>
                <td>{fullName || "N/A"}</td>
                <td>{formData.gender ? formData.gender.charAt(0).toUpperCase() + formData.gender.slice(1) : "N/A"}</td>
                <td>{formatLanguages(formData.language || {})}</td>
                <td>{formData.email || "N/A"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <button className="done-btn" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}

export default Submit;

