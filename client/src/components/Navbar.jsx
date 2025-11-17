import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          EV จองชาร์จ
        </Link>
        <div className="nav-menu">
          <Link to="/" className="nav-link">หน้าแรก</Link>
          <Link to="/map" className="nav-link">ค้นหาแผนที่</Link>
          {user && <Link to="/history" className="nav-link">ประวัติการจอง</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="nav-link">แผงผู้ดูแล</Link>}
        </div>
        <div className="nav-auth">
          {user ? (
            <div className="user-menu">
              <span>สวัสดี, {user.name || user.email}</span>
              <button onClick={handleLogout} className="logout-btn">ออกจากระบบ</button>
            </div>
          ) : (
            <div>
              <Link to="/login" className="nav-link">เข้าสู่ระบบ</Link>
              <Link to="/register" className="nav-link register">สมัครสมาชิก</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
