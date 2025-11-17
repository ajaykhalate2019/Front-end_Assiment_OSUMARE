import React, { createContext, useContext, useState, useCallback } from 'react';

const SubmissionsContext = createContext();

export const useSubmissions = () => {
  const context = useContext(SubmissionsContext);
  if (!context) {
    throw new Error('useSubmissions must be used within SubmissionsProvider');
  }
  return context;
};

export const SubmissionsProvider = ({ children }) => {
  const [submissions, setSubmissions] = useState([]);

  const addSubmission = useCallback((formData) => {
    setSubmissions((prev) => {
      // Check if submission already exists (prevent duplicates)
      const exists = prev.some(
        (sub) =>
          sub.email === formData.email &&
          sub.phone === formData.phone &&
          sub.name === `${formData.firstName || ''} ${formData.lastName || ''}`.trim()
      );
      
      if (exists) {
        return prev; // Don't add duplicate
      }
      
      const newSubmission = {
        id: Date.now(),
        name: `${formData.firstName || ''} ${formData.lastName || ''}`.trim(),
        email: formData.email || '',
        phone: formData.phone || '',
        gender: formData.gender || '',
        language: formData.language || {},
        timestamp: new Date().toLocaleString(),
      };
      return [newSubmission, ...prev];
    });
  }, []);

  return (
    <SubmissionsContext.Provider value={{ submissions, addSubmission }}>
      {children}
    </SubmissionsContext.Provider>
  );
};

