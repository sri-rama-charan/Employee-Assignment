import { useState, useEffect } from 'react';
import { fetchEmployees } from '../services/apiService';


const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchEmployees();
        setEmployees(data);
      } catch (err) {
        setError('Failed to load employee data.');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []); 

  return { employees, loading, error };
};

export { useEmployees };