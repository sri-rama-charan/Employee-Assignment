import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import LoginPage from './pages/LoginPage';
import ListPage from './pages/ListPage';
import DetailsPage from './pages/DetailsPage.jsx'; 
import SalaryChartPage from './pages/SalaryChartPage.jsx';
import PhotoResultPage from './pages/PhotoResultPage.jsx';
import MapPage from './pages/MapPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage/>} />
        <Route path="/list" element={<ProtectedRoute><ListPage/></ProtectedRoute>} />
        <Route path="/details/:id" element={<ProtectedRoute><DetailsPage /></ProtectedRoute>} />
        <Route path="/photo" element={<ProtectedRoute><PhotoResultPage /></ProtectedRoute>} />
        <Route path="/chart" element={<ProtectedRoute><SalaryChartPage /></ProtectedRoute>} />
        <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
