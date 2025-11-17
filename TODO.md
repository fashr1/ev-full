# TODO List for EV Charger Booking Website

## Project Setup
- [x] Create client/ folder for React frontend with Vite
- [x] Create server/ folder for Express backend
- [x] Set up package.json for client with React, Vite, Mapbox, and other dependencies
- [x] Set up package.json for server with Express, CORS, etc.
- [x] Create basic file structure for client: index.html, src/App.jsx, src/main.jsx, src/App.css
- [x] Create basic file structure for server: server.js, routes/, models/ (JSON files), middleware/auth.js

## Frontend Development
- [x] Implement routing with React Router
- [x] Create Home page (แนะนำบริการ)
- [x] Create Map & Search page with Mapbox integration, filters (ประเภทหัวชาร์จ, ราคา, ระยะทาง, สถานะ)
- [x] Create Station Detail page (แสดงรายละเอียดสถานี, ปุ่มจอง)
- [x] Create Booking page (เลือกวัน-เวลา, ยืนยันจอง)
- [x] Create User History page (ประวัติการจอง)
- [x] Create Login/Register pages
- [x] Create Admin Dashboard (จัดการสถานี, จอง, สถิติ)
- [x] Implement AuthContext for authentication
- [x] Make UI responsive for mobile
- [x] Add Thai language support and content
- [x] Implement protected routes (require login before accessing main pages)

## Backend Development
- [x] Set up Express server with CORS
- [x] Create API routes for chargers, bookings, users
- [x] Implement mock database with JSON files (chargers.json, users.json, bookings.json)
- [x] Add authentication middleware (JWT or simple session)
- [x] Implement CRUD operations for chargers, bookings, users

## Integration and Features
- [x] Connect frontend with backend APIs (replace mock auth with real API calls)
- [x] Connect MapSearch page with backend API
- [ ] Add real-time status updates for chargers
- [ ] Implement booking logic with availability checks
- [ ] Add notifications (mock for now)
- [ ] Add routing suggestions using Mapbox
- [ ] Test full flow: search -> book -> confirm

## User Features (New Requirements)
- [x] Register/Login (already implemented)
- [x] Search chargers from current location (geolocation)
- [x] Search chargers on map (already implemented)
- [x] Book charging time (already implemented)
- [ ] Scan QR code to start charging at station
- [ ] Pay with supported payment methods
- [ ] Check charging status/progress
- [ ] View charging history (already implemented)
- [ ] View payment history

## Testing and Deployment
- [ ] Test all pages and features
- [ ] Ensure responsive design
- [ ] Add error handling
- [ ] Prepare for deployment (optional)
