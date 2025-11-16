import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MapPage from './pages/Map'
import { AuthProvider } from './components/AuthContext'

export default function App(){
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <div className="text-lg font-bold">EV Charger</div>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/map" className="hover:underline">Map</Link>
            <Link to="/login" className="hover:underline">Login</Link>
          </nav>
        </header>

        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/map" element={<MapPage/>} />
          </Routes>
        </main>

        <footer className="bg-gray-100 text-gray-600 p-4 text-center">
          EV Charger Demo
        </footer>
      </div>
    </AuthProvider>
  )
}
