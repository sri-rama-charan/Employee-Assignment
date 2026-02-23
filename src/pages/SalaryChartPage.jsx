import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useEmployees } from '../hooks/useEmployees';
import './SalaryChartPage.css';
import LoadingSpinner from '../components/LoadingSpinner';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SalaryChartPage = () => {
  const navigate = useNavigate();
  // Using the custom hook to fetch data
  const { employees, loading, error } = useEmployees();

  // Prepare data for the chart
  const getChartData = () => {
    if (!employees || employees.length === 0) {
      return { labels: [], datasets: [] };
    }

    const firstTenEmployees = employees.slice(0, 10);
    const labels = firstTenEmployees.map(emp => emp.name);
    const salaryData = firstTenEmployees.map(emp => 
      // Convert salary string (e.g., "$320,800") to a number
      Number(emp.salary.replace(/[$,]/g, ''))
    );

    return {
      labels,
      datasets: [
        {
          label: 'Salary (USD)',
          data: salaryData,
          backgroundColor: 'rgba(0, 123, 255, 0.6)',
          borderColor: 'rgba(0, 123, 255, 1)',
          borderWidth: 1,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Salaries of the First 10 Employees',
        font: {
          size: 18
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          // Format the y-axis labels as currency
          callback: function(value) {
            return '$' + new Intl.NumberFormat().format(value);
          }
        }
      }
    }
  };
  
  if (loading) return <LoadingSpinner message="Loading chart data..." />;
  if (error) return <div className="status-message error">{error}</div>;

  return (
    <div className="chart-page-body">
      <div className="chart-container">
        <div className="chart-header">
          <button className="back-button" onClick={() => navigate('/list')}>
            &larr; Back to List
          </button>
        </div>
        <Bar options={chartOptions} data={getChartData()} />
      </div>
    </div>
  );
};

export default SalaryChartPage;