import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './UserHistory.css';

// Mock data - replace with API call
const mockBookings = [
  {
    id: 1,
    stationName: 'สถานีชาร์จเซ็นทรัลเวิลด์',
    date: '2024-01-15',
    startTime: '14:00',
    duration: 2,
    totalPrice: 16,
    status: 'completed',
    stationId: 1
  },
  {
    id: 2,
    stationName: 'สถานีชาร์จเอ็มควอเทียร์',
    date: '2024-01-20',
    startTime: '10:00',
    duration: 3,
    totalPrice: 15,
    status: 'upcoming',
    stationId: 2
  },
  {
    id: 3,
    stationName: 'สถานีชาร์จเดอะมอลล์บางกะปิ',
    date: '2024-01-10',
    startTime: '16:00',
    duration: 1,
    totalPrice: 7,
    status: 'cancelled',
    stationId: 3
  }
];

const UserHistory = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!user) {
      return;
    }

    // Simulate API call
    const fetchBookings = async () => {
      setLoading(true);
      setTimeout(() => {
        setBookings(mockBookings);
        setLoading(false);
      }, 500);
    };

    fetchBookings();
  }, [user]);

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'เสร็จสิ้น';
      case 'upcoming':
        return 'รอการใช้งาน';
      case 'cancelled':
        return 'ยกเลิก';
      default:
        return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'upcoming':
        return 'status-upcoming';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  if (!user) {
    return (
      <div className="auth-required">
        <h2>กรุณาเข้าสู่ระบบ</h2>
        <p>คุณต้องเข้าสู่ระบบเพื่อดูประวัติการจอง</p>
        <Link to="/login" className="btn-login">เข้าสู่ระบบ</Link>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">กำลังโหลดประวัติการจอง...</div>;
  }

  return (
    <div className="user-history">
      <div className="history-container">
        <h1>ประวัติการจอง</h1>

        <div className="filter-controls">
          <label>กรองตามสถานะ:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">ทั้งหมด</option>
            <option value="upcoming">รอการใช้งาน</option>
            <option value="completed">เสร็จสิ้น</option>
            <option value="cancelled">ยกเลิก</option>
          </select>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="no-bookings">
            <h2>ไม่มีประวัติการจอง</h2>
            <p>คุณยังไม่ได้ทำการจองใดๆ</p>
            <Link to="/map" className="btn-book-now">เริ่มจองตอนนี้</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {filteredBookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.stationName}</h3>
                  <span className={`status ${getStatusClass(booking.status)}`}>
                    {getStatusText(booking.status)}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <span className="label">วันที่:</span>
                    <span>{new Date(booking.date).toLocaleDateString('th-TH')}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">เวลา:</span>
                    <span>{booking.startTime} น.</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">ระยะเวลา:</span>
                    <span>{booking.duration} ชั่วโมง</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">ราคารวม:</span>
                    <span>{booking.totalPrice} บาท</span>
                  </div>
                </div>

                <div className="booking-actions">
                  {booking.status === 'upcoming' && (
                    <div>
                      <Link to={`/station/${booking.stationId}`} className="btn-view">
                        ดูสถานี
                      </Link>
                      <button className="btn-cancel">ยกเลิกการจอง</button>
                    </div>
                  )}
                  {booking.status === 'completed' && (
                    <Link to={`/station/${booking.stationId}`} className="btn-book-again">
                      จองอีกครั้ง
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserHistory;
