import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

// Mock data - replace with API calls
const mockStations = [
  { id: 1, name: 'สถานีชาร์จเซ็นทรัลเวิลด์', status: 'available', bookings: 15, revenue: 240 },
  { id: 2, name: 'สถานีชาร์จเอ็มควอเทียร์', status: 'occupied', bookings: 8, revenue: 120 },
  { id: 3, name: 'สถานีชาร์จเดอะมอลล์บางกะปิ', status: 'available', bookings: 22, revenue: 308 }
];

const mockBookings = [
  { id: 1, user: 'user@example.com', station: 'สถานีชาร์จเซ็นทรัลเวิลด์', date: '2024-01-15', status: 'confirmed' },
  { id: 2, user: 'john@example.com', station: 'สถานีชาร์จเอ็มควอเทียร์', date: '2024-01-16', status: 'pending' },
  { id: 3, user: 'jane@example.com', station: 'สถานีชาร์จเดอะมอลล์บางกะปิ', date: '2024-01-17', status: 'confirmed' }
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stations, setStations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    // Simulate API calls
    const fetchData = async () => {
      setLoading(true);
      setTimeout(() => {
        setStations(mockStations);
        setBookings(mockBookings);
        setLoading(false);
      }, 500);
    };

    fetchData();
  }, [user, navigate]);

  const toggleStationStatus = (stationId) => {
    setStations(prev => prev.map(station =>
      station.id === stationId
        ? { ...station, status: station.status === 'available' ? 'maintenance' : 'available' }
        : station
    ));
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(prev => prev.map(booking =>
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ));
  };

  const totalRevenue = stations.reduce((sum, station) => sum + station.revenue, 0);
  const totalBookings = stations.reduce((sum, station) => sum + station.bookings, 0);
  const availableStations = stations.filter(s => s.status === 'available').length;

  if (loading) {
    return <div className="loading">กำลังโหลดข้อมูล...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        <h1>แผงควบคุมผู้ดูแลระบบ</h1>

        <div className="dashboard-tabs">
          <button
            className={activeTab === 'overview' ? 'active' : ''}
            onClick={() => setActiveTab('overview')}
          >
            ภาพรวม
          </button>
          <button
            className={activeTab === 'stations' ? 'active' : ''}
            onClick={() => setActiveTab('stations')}
          >
            จัดการสถานี
          </button>
          <button
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={() => setActiveTab('bookings')}
          >
            จัดการการจอง
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>รายได้รวม</h3>
                <p className="stat-value">{totalRevenue} บาท</p>
                <p className="stat-label">เดือนนี้</p>
              </div>
              <div className="stat-card">
                <h3>จำนวนการจอง</h3>
                <p className="stat-value">{totalBookings}</p>
                <p className="stat-label">เดือนนี้</p>
              </div>
              <div className="stat-card">
                <h3>สถานีว่าง</h3>
                <p className="stat-value">{availableStations}</p>
                <p className="stat-label">จากทั้งหมด {stations.length} สถานี</p>
              </div>
              <div className="stat-card">
                <h3>อัตราการใช้งาน</h3>
                <p className="stat-value">{Math.round((totalBookings / (stations.length * 30)) * 100)}%</p>
                <p className="stat-label">เฉลี่ยต่อวัน</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stations' && (
          <div className="stations-section">
            <h2>จัดการสถานีชาร์จ</h2>
            <div className="stations-list">
              {stations.map(station => (
                <div key={station.id} className="station-item">
                  <div className="station-info">
                    <h3>{station.name}</h3>
                    <p>การจอง: {station.bookings} ครั้ง</p>
                    <p>รายได้: {station.revenue} บาท</p>
                  </div>
                  <div className="station-controls">
                    <span className={`status ${station.status}`}>
                      {station.status === 'available' ? 'ว่าง' :
                       station.status === 'occupied' ? 'ไม่ว่าง' : 'ปิดปรับปรุง'}
                    </span>
                    <button
                      onClick={() => toggleStationStatus(station.id)}
                      className="btn-toggle"
                    >
                      {station.status === 'available' ? 'ปิดใช้งาน' : 'เปิดใช้งาน'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bookings-section">
            <h2>จัดการการจอง</h2>
            <div className="bookings-list">
              {bookings.map(booking => (
                <div key={booking.id} className="booking-item">
                  <div className="booking-info">
                    <h3>{booking.station}</h3>
                    <p>ผู้ใช้: {booking.user}</p>
                    <p>วันที่: {new Date(booking.date).toLocaleDateString('th-TH')}</p>
                  </div>
                  <div className="booking-controls">
                    <span className={`status ${booking.status}`}>
                      {booking.status === 'confirmed' ? 'ยืนยันแล้ว' :
                       booking.status === 'pending' ? 'รอดำเนินการ' : 'ยกเลิก'}
                    </span>
                    {booking.status === 'pending' && (
                      <div className="action-buttons">
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                          className="btn-confirm"
                        >
                          ยืนยัน
                        </button>
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                          className="btn-cancel"
                        >
                          ยกเลิก
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
