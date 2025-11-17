const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data files
const CHARGERS_FILE = path.join(__dirname, 'data', 'chargers.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');
const BOOKINGS_FILE = path.join(__dirname, 'data', 'bookings.json');

// Helper function to read JSON files
async function readJsonFile(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
}

// Helper function to write JSON files
async function writeJsonFile(filePath, data) {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
  }
}

// Initialize data files if they don't exist
async function initializeDataFiles() {
  const dataDir = path.join(__dirname, 'data');
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (error) {
    // Directory already exists
  }

  // Initialize chargers
  const chargersExist = await fs.access(CHARGERS_FILE).then(() => true).catch(() => false);
  if (!chargersExist) {
    const initialChargers = [
      {
        id: 1,
        name: 'สถานีชาร์จเซ็นทรัลเวิลด์',
        address: '999/9 ถนนพระรามที่ 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ',
        lat: 13.7465,
        lng: 100.5297,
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
        lat: 13.7229,
        lng: 100.5687,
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
        lat: 13.7651,
        lng: 100.6377,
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
    await writeJsonFile(CHARGERS_FILE, initialChargers);
  }

  // Initialize users
  const usersExist = await fs.access(USERS_FILE).then(() => true).catch(() => false);
  if (!usersExist) {
    const initialUsers = [
      {
        id: 1,
        email: 'admin@example.com',
        password: 'admin',
        name: 'Admin User',
        role: 'admin'
      },
      {
        id: 2,
        email: 'user@example.com',
        password: 'user',
        name: 'Regular User',
        role: 'user'
      }
    ];
    await writeJsonFile(USERS_FILE, initialUsers);
  }

  // Initialize bookings
  const bookingsExist = await fs.access(BOOKINGS_FILE).then(() => true).catch(() => false);
  if (!bookingsExist) {
    const initialBookings = [
      {
        id: 1,
        userId: 2,
        stationId: 1,
        date: '2024-01-15',
        startTime: '14:00',
        duration: 2,
        totalPrice: 16,
        status: 'completed',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        userId: 2,
        stationId: 2,
        date: '2024-01-20',
        startTime: '10:00',
        duration: 3,
        totalPrice: 15,
        status: 'upcoming',
        createdAt: new Date().toISOString()
      }
    ];
    await writeJsonFile(BOOKINGS_FILE, initialBookings);
  }
}

// Routes

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const users = await readJsonFile(USERS_FILE);
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    const { password, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } else {
    res.status(401).json({ success: false, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  const users = await readJsonFile(USERS_FILE);

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, message: 'อีเมลนี้ถูกใช้งานแล้ว' });
  }

  const newUser = {
    id: users.length + 1,
    email,
    password,
    name,
    role: 'user'
  };

  users.push(newUser);
  await writeJsonFile(USERS_FILE, users);

  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ success: true, user: userWithoutPassword });
});

// Charger routes
app.get('/api/chargers', async (req, res) => {
  const chargers = await readJsonFile(CHARGERS_FILE);
  res.json(chargers);
});

app.get('/api/chargers/:id', async (req, res) => {
  const chargers = await readJsonFile(CHARGERS_FILE);
  const charger = chargers.find(c => c.id === parseInt(req.params.id));

  if (charger) {
    res.json(charger);
  } else {
    res.status(404).json({ message: 'ไม่พบสถานีชาร์จ' });
  }
});

// Booking routes
app.get('/api/bookings/:userId', async (req, res) => {
  const bookings = await readJsonFile(BOOKINGS_FILE);
  const userBookings = bookings.filter(b => b.userId === parseInt(req.params.userId));
  res.json(userBookings);
});

app.post('/api/bookings', async (req, res) => {
  const { userId, stationId, date, startTime, duration, totalPrice } = req.body;
  const bookings = await readJsonFile(BOOKINGS_FILE);

  const newBooking = {
    id: bookings.length + 1,
    userId: parseInt(userId),
    stationId: parseInt(stationId),
    date,
    startTime,
    duration: parseInt(duration),
    totalPrice: parseInt(totalPrice),
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  await writeJsonFile(BOOKINGS_FILE, bookings);

  res.json({ success: true, booking: newBooking });
});

// Admin routes
app.get('/api/admin/stats', async (req, res) => {
  const chargers = await readJsonFile(CHARGERS_FILE);
  const bookings = await readJsonFile(BOOKINGS_FILE);

  const totalRevenue = bookings
    .filter(b => b.status === 'completed')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const totalBookings = bookings.length;
  const availableStations = chargers.filter(c => c.status === 'available').length;

  res.json({
    totalRevenue,
    totalBookings,
    availableStations,
    totalStations: chargers.length
  });
});

app.get('/api/admin/chargers', async (req, res) => {
  const chargers = await readJsonFile(CHARGERS_FILE);
  res.json(chargers);
});

app.put('/api/admin/chargers/:id/status', async (req, res) => {
  const { status } = req.body;
  const chargers = await readJsonFile(CHARGERS_FILE);
  const chargerIndex = chargers.findIndex(c => c.id === parseInt(req.params.id));

  if (chargerIndex !== -1) {
    chargers[chargerIndex].status = status;
    await writeJsonFile(CHARGERS_FILE, chargers);
    res.json({ success: true });
  } else {
    res.status(404).json({ message: 'ไม่พบสถานีชาร์จ' });
  }
});

app.get('/api/admin/bookings', async (req, res) => {
  const bookings = await readJsonFile(BOOKINGS_FILE);
  const users = await readJsonFile(USERS_FILE);
  const chargers = await readJsonFile(CHARGERS_FILE);

  const bookingsWithDetails = bookings.map(booking => ({
    ...booking,
    user: users.find(u => u.id === booking.userId)?.email || 'Unknown',
    station: chargers.find(c => c.id === booking.stationId)?.name || 'Unknown'
  }));

  res.json(bookingsWithDetails);
});

app.put('/api/admin/bookings/:id/status', async (req, res) => {
  const { status } = req.body;
  const bookings = await readJsonFile(BOOKINGS_FILE);
  const bookingIndex = bookings.findIndex(b => b.id === parseInt(req.params.id));

  if (bookingIndex !== -1) {
    bookings[bookingIndex].status = status;
    await writeJsonFile(BOOKINGS_FILE, bookings);
    res.json({ success: true });
  } else {
    res.status(404).json({ message: 'ไม่พบการจอง' });
  }
});

// Initialize data and start server
initializeDataFiles().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
