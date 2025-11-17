import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Booking.css';

// Mock data - replace with API call
const mockChargers = [
  {
    id: 1,
    name: 'สถานีชาร์จเซ็นทรัลเวิลด์',
    type: 'DC Fast',
    price: 8,
    power: '150kW'
  },
  {
    id: 2,
    name: 'สถานีชาร์จเอ็มควอเทียร์',
    type: 'AC',
    price: 5,
    power: '22kW'
  },
  {
    id: 3,
    name: 'สถานีชาร์จเดอะมอลล์บางกะปิ',
    type: 'DC Fast',
    price: 7,
    power: '50kW'
  }
];

const Booking = () => {
  const { stationId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [station, setStation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    date: '',
    startTime: '',
    duration: 1,
    vehicleType: 'sedan'
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Simulate API call
    const fetchStation = async () => {
      setLoading(true);
      const foundStation = mockChargers.find(c => c.id === parseInt(stationId));
      setTimeout(() => {
        setStation(foundStation);
        setLoading(false);
      }, 500);
    };

    fetchStation();
  }, [stationId, user, navigate]);

  useEffect(() => {
    if (station && bookingData.duration) {
      setTotalPrice(station.price * bookingData.duration);
    }
  }, [station, bookingData.duration]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In real app, this would create a booking
      alert('จองสำเร็จ! คุณจะได้รับอีเมลยืนยันการจอง');
      navigate('/history');
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการจอง กรุณาลองใหม่อีกครั้ง');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">กำลังโหลด...</div>;
  }

  if (!station) {
    return <div className="error">ไม่พบข้อมูลสถานีชาร์จ</div>;
  }

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <div className="booking">
      <div className="booking-container">
        <h1>จองจุดชาร์จ</h1>

        <div className="station-summary">
          <h2>{station.name}</h2>
          <p>{station.type} - {station.power}</p>
          <p>ราคา: {station.price} บาท/ชั่วโมง</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h3>เลือกวันที่และเวลา</h3>

            <div className="form-group">
              <label htmlFor="date">วันที่ต้องการชาร์จ</label>
              <input
                type="date"
                id="date"
                name="date"
                value={bookingData.date}
                onChange={handleInputChange}
                min={today}
                max={maxDateStr}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="startTime">เวลาเริ่มชาร์จ</label>
              <select
                id="startTime"
                name="startTime"
                value={bookingData.startTime}
                onChange={handleInputChange}
                required
              >
                <option value="">เลือกเวลา</option>
                <option value="06:00">06:00</option>
                <option value="07:00">07:00</option>
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
                <option value="18:00">18:00</option>
                <option value="19:00">19:00</option>
                <option value="20:00">20:00</option>
                <option value="21:00">21:00</option>
                <option value="22:00">22:00</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="duration">ระยะเวลาที่ต้องการชาร์จ (ชั่วโมง)</label>
              <select
                id="duration"
                name="duration"
                value={bookingData.duration}
                onChange={handleInputChange}
                required
              >
                <option value="1">1 ชั่วโมง</option>
                <option value="2">2 ชั่วโมง</option>
                <option value="3">3 ชั่วโมง</option>
                <option value="4">4 ชั่วโมง</option>
                <option value="5">5 ชั่วโมง</option>
                <option value="6">6 ชั่วโมง</option>
                <option value="7">7 ชั่วโมง</option>
                <option value="8">8 ชั่วโมง</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="vehicleType">ประเภทรถ</label>
              <select
                id="vehicleType"
                name="vehicleType"
                value={bookingData.vehicleType}
                onChange={handleInputChange}
                required
              >
                <option value="sedan">รถยนต์นั่งส่วนบุคคล</option>
                <option value="suv">รถ SUV</option>
                <option value="truck">รถบรรทุก</option>
                <option value="motorcycle">รถจักรยานยนต์</option>
              </select>
            </div>
          </div>

          <div className="booking-summary">
            <h3>สรุปการจอง</h3>
            <div className="summary-item">
              <span>ราคาต่อชั่วโมง:</span>
              <span>{station.price} บาท</span>
            </div>
            <div className="summary-item">
              <span>จำนวนชั่วโมง:</span>
              <span>{bookingData.duration}</span>
            </div>
            <div className="summary-total">
              <span>รวมทั้งสิ้น:</span>
              <span>{totalPrice} บาท</span>
            </div>
          </div>

          <button type="submit" className="btn-confirm" disabled={submitting}>
            {submitting ? 'กำลังดำเนินการ...' : 'ยืนยันการจอง'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
