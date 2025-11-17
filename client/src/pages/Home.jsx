import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>ยินดีต้อนรับสู่บริการจองจุดชาร์จรถไฟฟ้า</h1>
          <p>ค้นหา จอง และชาร์จรถไฟฟ้าของคุณได้อย่างง่ายดาย ไม่ต้องรอคิวอีกต่อไป</p>
          <div className="hero-buttons">
            <Link to="/map" className="btn-primary">เริ่มค้นหา</Link>
            <Link to="/register" className="btn-secondary">สมัครสมาชิก</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>ฟีเจอร์หลัก</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>ค้นหาบนแผนที่</h3>
              <p>ค้นหาจุดชาร์จที่ใกล้ที่สุดด้วยแผนที่แบบ interactive พร้อมตัวกรองตามความต้องการ</p>
            </div>
            <div className="feature-card">
              <h3>จองล่วงหน้า</h3>
              <p>จองจุดชาร์จล่วงหน้าเพื่อให้มั่นใจว่าจะมีที่ชาร์จเมื่อถึงเวลา</p>
            </div>
            <div className="feature-card">
              <h3>ติดตามสถานะ</h3>
              <p>ติดตามสถานะการชาร์จและประวัติการใช้งานได้แบบเรียลไทม์</p>
            </div>
            <div className="feature-card">
              <h3>ระบบผู้ดูแล</h3>
              <p>สำหรับเจ้าของสถานีชาร์จในการจัดการและดูสถิติการใช้งาน</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>พร้อมเริ่มใช้งานแล้วหรือยัง?</h2>
          <p>สมัครสมาชิกวันนี้เพื่อเข้าถึงบริการเต็มรูปแบบ</p>
          <Link to="/register" className="btn-primary">สมัครสมาชิกฟรี</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
