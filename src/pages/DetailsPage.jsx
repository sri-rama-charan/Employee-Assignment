import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchEmployees } from '../services/apiService';
import CameraCapture from '../components/CameraCapture'; 
import './DetailsPage.css';
import LoadingSpinner from '../components/LoadingSpinner';

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    const getEmployeeDetails = async () => {
      try {
        const allEmployees = await fetchEmployees();
        const selectedEmployee = allEmployees.find(emp => emp.id === id);
        if (selectedEmployee) {
          setEmployee(selectedEmployee);
        } else {
          setError('Employee not found.');
        }
      } catch (err) {
        setError('Failed to fetch employee details.');
      } finally {
        setLoading(false);
      }
    };
    getEmployeeDetails();
  }, [id]);

  const handlePhotoCapture = (imageData) => {
    setShowCamera(false);
    navigate('/photo', { state: { image: imageData } });
  };

  if (loading) {
    return <LoadingSpinner message="Loading details..." />;
  }

  if (error) {
    return <div className="status-message error">{error}</div>;
  }

  if (!employee) {
    return null; // Or some other UI for "not found"
  }

  return (
    <>
        <div className="details-page-body">
        <div className="details-container">
            <div className="details-top-bar">
              <button className="back-button" onClick={() => navigate('/list')}>
                &larr; Back to List
              </button>
            </div>
            <div className="details-header">
            <h1 className="employee-name-details">{employee.name}</h1>
            <p className="employee-position-details">{employee.position}</p>
            </div>
            <div className="details-content">
            <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{employee.city}</span>
            </div>
            <div className="detail-item">
                <span className="detail-label">Start Date</span>
                <span className="detail-value">{employee.startDate}</span>
            </div>
            <div className="detail-item">
                <span className="detail-label">Salary</span>
                <span className="detail-value">{employee.salary}</span>
            </div>
            </div>
            <div className="details-actions">
                <button
                  className="capture-button"
                  onClick={() => setShowCamera(true)}
                >
                    Capture Photo
                </button>
            </div>
        </div>

            {showCamera && (
            <CameraCapture 
            onCapture={handlePhotoCapture} 
            onCancel={() => setShowCamera(false)} 
            />
        )}
        </div>
    </>
  );
};

export default DetailsPage;