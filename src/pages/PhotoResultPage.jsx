import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PhotoResultPage.css';

const PhotoResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const imageSrc = location.state?.image; // Safely access the image from state

  if (!imageSrc) {
    return (
      <div className="photo-result-body">
        <div className="photo-container">
          <h2>No photo captured.</h2>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="photo-result-body">
      <div className="photo-container">
        <h2>Captured Photo</h2>
        <img src={imageSrc} alt="Captured" className="captured-image" />
        <button onClick={() => navigate(-1)}>Back to Details</button>
      </div>
    </div>
  );
};

export default PhotoResultPage;