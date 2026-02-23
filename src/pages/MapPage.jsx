import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEmployees } from '../hooks/useEmployees';
import './MapPage.css';
import LoadingSpinner from '../components/LoadingSpinner';

// Fix for default marker icon issue in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// City coordinates mapping (approximate coordinates for common cities)
const cityCoordinates = {
  'Edinburgh': [55.9533, -3.1883],
  'Tokyo': [35.6762, 139.6503],
  'San Francisco': [37.7749, -122.4194],
  'London': [51.5074, -0.1278],
  'New York': [40.7128, -74.0060],
  'Singapore': [1.3521, 103.8198],
  'Sidney': [-33.8688, 151.2093], // Sydney
  'Sydney': [-33.8688, 151.2093],
};

const GEO_CACHE_KEY = 'cityGeoCache';
const GEO_REQUEST_DELAY_MS = 250;

const MapPage = () => {
  const navigate = useNavigate();
  const { employees, loading, error } = useEmployees();
  const [cityData, setCityData] = useState([]);
  const [geoLoading, setGeoLoading] = useState(false);

  const geocodeCity = async (city) => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(city)}`;
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return null;
    }
    const data = await response.json();
    if (!data || data.length === 0) {
      return null;
    }
    return [Number(data[0].lat), Number(data[0].lon)];
  };

  useEffect(() => {
    if (!employees || employees.length === 0) {
      setCityData([]);
      return;
    }

    let isMounted = true;

    const loadCityData = async () => {
      setGeoLoading(true);

      const cache = JSON.parse(localStorage.getItem(GEO_CACHE_KEY) || '{}');
      const citiesMap = new Map();

      employees.forEach((emp) => {
        const city = emp.city;
        if (!citiesMap.has(city)) {
          citiesMap.set(city, {
            name: city,
            employees: [],
            coordinates: cityCoordinates[city] || cache[city] || null,
          });
        }
        citiesMap.get(city).employees.push(emp);
      });

      const citiesArray = Array.from(citiesMap.values());

      for (const city of citiesArray) {
        if (!city.coordinates) {
          try {
            const coords = await geocodeCity(city.name);
            if (coords) {
              city.coordinates = coords;
              cache[city.name] = coords;
            }
          } catch (err) {
            // Ignore geocoding failures and keep null coordinates.
          }

          await new Promise((resolve) => setTimeout(resolve, GEO_REQUEST_DELAY_MS));
        }
      }

      localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache));

      if (isMounted) {
        setCityData(citiesArray);
        setGeoLoading(false);
      }
    };

    loadCityData();

    return () => {
      isMounted = false;
    };
  }, [employees]);

  if (loading || geoLoading) {
    return <LoadingSpinner message="Loading map data..." />;
  }

  if (error) {
    return (
      <div className="map-page-body">
        <div className="status-message error">{error}</div>
      </div>
    );
  }

  // Calculate center position (average of all coordinates)
  const mappableCities = cityData.filter((city) => city.coordinates);
  const center = mappableCities.length > 0
    ? [
        mappableCities.reduce((sum, city) => sum + city.coordinates[0], 0) / mappableCities.length,
        mappableCities.reduce((sum, city) => sum + city.coordinates[1], 0) / mappableCities.length
      ]
    : [20, 0];

  return (
    <div className="map-page-body">
      <div className="map-page-container">
        <div className="map-header">
          <button className="back-button" onClick={() => navigate('/list')}>
            &larr; Back to List
          </button>
          <h1>Employee Locations</h1>
          <div className="map-stats">
            <span>{cityData.length} Cities</span>
            <span>{employees.length} Employees</span>
          </div>
        </div>
        
        <div className="map-wrapper">
          <MapContainer 
            center={center} 
            zoom={2} 
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {mappableCities.map((city, index) => (
              <Marker key={index} position={city.coordinates}>
                <Popup>
                  <div className="map-popup">
                    <h3>{city.name}</h3>
                    <p><strong>{city.employees.length}</strong> employee{city.employees.length !== 1 ? 's' : ''}</p>
                    <ul className="popup-employee-list">
                      {city.employees.slice(0, 5).map((emp, idx) => (
                        <li key={idx}>{emp.name} - {emp.position}</li>
                      ))}
                      {city.employees.length > 5 && (
                        <li className="more-indicator">
                          +{city.employees.length - 5} more...
                        </li>
                      )}
                    </ul>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="city-legend">
          <h3>Cities</h3>
          <div className="city-list">
            {cityData.map((city, index) => (
              <div key={index} className="city-item">
                <span className="city-name">{city.name}</span>
                <span className="city-count">
                  {city.employees.length} employees{city.coordinates ? '' : ' (location unavailable)'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
