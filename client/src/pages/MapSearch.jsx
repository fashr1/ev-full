import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './MapSearch.css';

const MapSearch = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [chargers, setChargers] = useState([]);
  const [filteredChargers, setFilteredChargers] = useState([]);
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'all',
    priceRange: 'all'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationError('ไม่สามารถเข้าถึงตำแหน่งปัจจุบันได้');
        }
      );
    } else {
      setLocationError('เบราว์เซอร์ไม่รองรับการระบุตำแหน่ง');
    }
  }, []);

  // Fetch chargers from API
  useEffect(() => {
    const fetchChargers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/chargers');
        setChargers(response.data);
        setFilteredChargers(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching chargers:', err);
        setError('ไม่สามารถโหลดข้อมูลสถานีชาร์จได้');
        setLoading(false);
      }
    };

    fetchChargers();
  }, []);

  // Initialize map
  useEffect(() => {
    if (loading || !chargers.length || map.current) return;

    mapboxgl.accessToken = 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNsZjE3d3J5ZjB6MTMzdXBhMjgwZGZzZzcifQ.9HFrIpGhJhvq9YwjuOPFtQ'; // Replace with your Mapbox token

    const centerCoords = userLocation ? [userLocation.lng, userLocation.lat] : [100.5018, 13.7563];

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: centerCoords,
      zoom: 10
    });

    // Add user location marker if available
    if (userLocation) {
      new mapboxgl.Marker({ color: '#3498db' })
        .setLngLat([userLocation.lng, userLocation.lat])
        .setPopup(new mapboxgl.Popup().setHTML('<h4>ตำแหน่งของคุณ</h4>'))
        .addTo(map.current);
    }

    // Add markers for chargers
    chargers.forEach(charger => {
      const marker = new mapboxgl.Marker({
        color: charger.status === 'available' ? '#27ae60' : '#e74c3c'
      })
        .setLngLat([charger.lng, charger.lat])
        .addTo(map.current);

      // Add popup
      const popup = new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
          <div class="marker-popup">
            <h3>${charger.name}</h3>
            <p>${charger.type} - ${charger.power}</p>
            <p>ราคา: ${charger.price} บาท/ชั่วโมง</p>
            <p>สถานะ: ${charger.status === 'available' ? 'ว่าง' : 'ไม่ว่าง'}</p>
            <a href="/station/${charger.id}" class="popup-link">ดูรายละเอียด</a>
          </div>
        `);

      marker.setPopup(popup);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [chargers, loading, userLocation]);

  // Filter chargers
  useEffect(() => {
    let filtered = chargers;

    if (filters.type !== 'all') {
      filtered = filtered.filter(charger => charger.type === filters.type);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(charger => charger.status === filters.status);
    }

    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(charger => {
        if (max) {
          return charger.price >= min && charger.price <= max;
        }
        return charger.price >= min;
      });
    }

    // Sort by distance if user location is available
    if (userLocation) {
      filtered = filtered.sort((a, b) => {
        const distA = Math.sqrt(Math.pow(a.lat - userLocation.lat, 2) + Math.pow(a.lng - userLocation.lng, 2));
        const distB = Math.sqrt(Math.pow(b.lat - userLocation.lat, 2) + Math.pow(b.lng - userLocation.lng, 2));
        return distA - distB;
      });
    }

    setFilteredChargers(filtered);
  }, [filters, chargers, userLocation]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  if (loading) {
    return <div className="loading">กำลังโหลดข้อมูลสถานีชาร์จ...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="map-search">
      <div className="filters">
        <h2>ค้นหาจุดชาร์จ</h2>
        <div className="filter-controls">
          <div className="filter-group">
            <label>ประเภทหัวชาร์จ:</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <option value="all">ทั้งหมด</option>
              <option value="DC Fast">DC Fast</option>
              <option value="AC">AC</option>
            </select>
          </div>

          <div className="filter-group">
            <label>สถานะ:</label>
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="all">ทั้งหมด</option>
              <option value="available">ว่าง</option>
              <option value="occupied">ไม่ว่าง</option>
            </select>
          </div>

          <div className="filter-group">
            <label>ช่วงราคา:</label>
            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              <option value="all">ทั้งหมด</option>
              <option value="0-5">0-5 บาท</option>
              <option value="5-10">5-10 บาท</option>
              <option value="10-100">มากกว่า 10 บาท</option>
            </select>
          </div>
        </div>
      </div>

      <div className="map-container">
        <div ref={mapContainer} className="map" />
      </div>

      <div className="charger-list">
        <h3>รายการจุดชาร์จ ({filteredChargers.length})</h3>
        <div className="chargers-grid">
          {filteredChargers.map(charger => (
            <div key={charger.id} className="charger-card">
              <h4>{charger.name}</h4>
              <p>{charger.address}</p>
              <div className="charger-details">
                <span className="type">{charger.type}</span>
                <span className="power">{charger.power}</span>
                <span className="price">{charger.price} บาท/ชม.</span>
                <span className={`status ${charger.status}`}>
                  {charger.status === 'available' ? 'ว่าง' : 'ไม่ว่าง'}
                </span>
              </div>
              <Link to={`/station/${charger.id}`} className="view-details-btn">
                ดูรายละเอียด
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapSearch;
