import React from 'react';
import { useSubmissions } from '../context/SubmissionsContext';
import '../styles/SubmissionsTable.css';

function SubmissionsTable() {
  const { submissions } = useSubmissions();

  const formatLanguages = (languages) => {
    if (!languages) return 'None';
    const selected = Object.entries(languages)
      .filter(([_, selected]) => selected)
      .map(([lang, _]) => lang.charAt(0).toUpperCase() + lang.slice(1));
    return selected.join(', ') || 'None';
  };

  if (submissions.length === 0) {
    return null;
  }

  return (
    <section className="submissions-section">
      <div className="submissions-container">
        <h2 className="submissions-title">Recent Submissions</h2>
        <div className="table-wrapper">
          <table className="submissions-table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" />
                </th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Submission Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((submission) => (
                <tr key={submission.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>{submission.name || 'N/A'}</td>
                  <td>{submission.email || 'N/A'}</td>
                  <td>{submission.phone || 'N/A'}</td>
                  <td>{submission.timestamp || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default SubmissionsTable;

