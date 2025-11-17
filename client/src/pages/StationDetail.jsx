import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './StationDetail.css';

// Mock data - replace with API call
const mockChargers = [
  {
    id: 1,
    name: 'สถานีชาร์จเซ็นทรัลเวิลด์',
    address: '999/9 ถนนพระรามที่ 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ',
    type: 'DC Fast',
    price: 8,
    status: 'available',
    connectors: ['CCS2', 'CHAdeMO'],
    power: '150kW',
    description: 'สถานีชาร์จระดับพรีเมียม ตั้งอยู่ในใจกลางเมือง เปิดให้บริการ 24 ชั่วโมง',
    amenities: ['WiFi', 'ร้านกาแฟ', 'ที่จอดรถ', 'ห้องน้ำ'],
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    rating: 4.5,
    reviews: 128,
    operatingHours: '24 ชั่วโมง'
  },
  {
    id: 2,
    name: 'สถานีชาร์จเอ็มควอเทียร์',
    address: '22 ถนนพระรามที่ 4 แขวงคลองเตย เขตคลองเตย กรุงเทพฯ',
    type: 'AC',
    price: 5,
    status: 'occupied',
    connectors: ['Type 2'],
    power: '22kW',
    description: 'สถานีชาร์จในห้างสรรพสินค้า สะดวกสบาย มีที่จอดรถเพียงพอ',
    amenities: ['WiFi', 'ร้านอาหาร', 'ที่จอดรถ'],
    images: ['/api/placeholder/400/300'],
    rating: 4.2,
    reviews: 89,
    operatingHours: '10:00 - 22:00'
  },
  {
    id: 3,
    name: 'สถานีชาร์จเดอะมอลล์บางกะปิ',
    address: '500 ถนนลาดพร้าว แขวงคลองจั่น เขตบางกะปิ กรุงเทพฯ',
    type: 'DC Fast',
    price: 7,
    status: 'available',
    connectors: ['CCS2'],
    power: '50kW',
    description: 'สถานีชาร์จในศูนย์การค้าใหญ่ มีบริการครบครัน',
    amenities: ['WiFi', 'ร้านค้า', 'ที่จอดรถ', 'ห้องน้ำ', 'ร้านอาหาร'],
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
    rating: 4.7,
    reviews: 203,
    operatingHours: '10:00 - 22:00'
  }
];

const StationDetail = () => {
  const { id } = useParams();
  const [station, setStation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchStation = async () => {
      setLoading(true);
      // In real app, this would be an API call
      const foundStation = mockChargers.find(c => c.id === parseInt(id));
      setTimeout(() => {
        setStation(foundStation);
        setLoading(false);
      }, 500);
    };

    fetchStation();
  }, [id]);

  if (loading) {
    return <div className="loading">กำลังโหลด...</div>;
  }

  if (!station) {
    return <div className="error">ไม่พบข้อมูลสถานีชาร์จ</div>;
  }

  return (
    <div className="station-detail">
      <div className="station-header">
        <h1>{station.name}</h1>
        <div className="station-rating">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <span>{station.rating} ({station.reviews} รีวิว)</span>
        </div>
      </div>

      <div className="station-content">
        <div className="station-images">
          {station.images.map((image, index) => (
            <img key={index} src={image} alt={`${station.name} ${index + 1}`} />
          ))}
        </div>

        <div className="station-info">
          <div className="info-section">
            <h2>ข้อมูลสถานี</h2>
            <p><strong>ที่อยู่:</strong> {station.address}</p>
            <p><strong>ประเภท:</strong> {station.type}</p>
            <p><strong>กำลังไฟ:</strong> {station.power}</p>
            <p><strong>ราคา:</strong> {station.price} บาท/ชั่วโมง</p>
            <p><strong>เวลาเปิดทำการ:</strong> {station.operatingHours}</p>
            <p><strong>สถานะ:</strong>
              <span className={`status ${station.status}`}>
                {station.status === 'available' ? 'ว่าง' : 'ไม่ว่าง'}
              </span>
            </p>
          </div>

          <div className="info-section">
            <h2>หัวชาร์จที่มี</h2>
            <div className="connectors">
              {station.connectors.map((connector, index) => (
                <span key={index} className="connector-tag">{connector}</span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h2>สิ่งอำนวยความสะดวก</h2>
            <div className="amenities">
              {station.amenities.map((amenity, index) => (
                <span key={index} className="amenity-tag">{amenity}</span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h2>คำอธิบาย</h2>
            <p>{station.description}</p>
          </div>

          <div className="booking-section">
            {station.status === 'available' ? (
              <Link to={`/booking/${station.id}`} className="btn-book">
                จองตอนนี้
              </Link>
            ) : (
              <button className="btn-unavailable" disabled>
                ไม่ว่างในขณะนี้
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationDetail;
