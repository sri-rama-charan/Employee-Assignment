import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ListPage.css';
import { useEmployees } from '../hooks/useEmployees';
import LoadingSpinner from '../components/LoadingSpinner';

const ListPage = () => {
  const { employees, loading, error } = useEmployees();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };


  const getInitials = (name) => {
    const nameParts = name.split(' ');
    if (nameParts.length > 1) {
      return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  if (loading) {
    return <LoadingSpinner message="Loading employees..." />;
  }

  if (error) {
    return <div className="status-message error">{error}</div>;
  }

  return (
    <div className="list-page-body">
      <div className="list-container">
        <header className="list-header">
          <div className="list-title">
            <h1>Employee Directory</h1>
            <span className="employee-count">{employees.length} Employees</span>
          </div>
          <div className="action-buttons">
            <button onClick={() => navigate('/chart')}>View Salary Chart</button>
            <button onClick={() => navigate('/map')}>View Map</button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </header>
        <ul className="employee-list">
          {employees.map((emp) => (
            <li
              key={emp.id}
              className="employee-list-item"
              onClick={() => navigate(`/details/${emp.id}`)}
            >
              <div className="employee-avatar">{getInitials(emp.name)}</div>
              
              <div className="employee-info">
                <span className="employee-name">{emp.name}</span>
                <span className="employee-position">{emp.position}</span>
              </div>
              <div className="employee-location">{emp.city}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ListPage;