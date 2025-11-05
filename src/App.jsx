import { Routes, Route, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ListCenters from './pages/ListCenters'
import NewsPage from './pages/NewsPage'
import DetailedInformation from './pages/DetailedInformation'
import VehicleManagement from './pages/VehicleManagement'
import VehicleRegistration from './pages/VehicleRegistration'
import VehicleDetails from './pages/VehicleDetails'
import VehicleInspection from './pages/VehicleInspection'
import VehicleInspectionBooking from './pages/VehicleInspectionBooking'
import AppointmentDetails from './pages/AppointmentDetails'
import NotificationTest from './pages/NotificationTest'
import NotFoundPage from './pages/NotFoundPage'
import Header from './components/header'
import HeaderUser from './components/headerUser'
import Login from './pages/Login'
import './App.css'

function App() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)

  // Kiểm tra trạng thái đăng nhập khi component mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true'
    setIsLoggedIn(loggedIn)
  }, [])

  // Hàm để cập nhật trạng thái đăng nhập
  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    setShowLoginModal(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('userName')
    localStorage.removeItem('userPhone')
    setIsLoggedIn(false)
    navigate('/about', { replace: true })
  }

  const handleOpenLogin = () => {
    setShowLoginModal(true)
  }

  const handleCloseLogin = () => {
    setShowLoginModal(false)
  }

  return (
    <>
      {/* Hiển thị Header tùy theo trạng thái đăng nhập */}
      {isLoggedIn ? (
        <HeaderUser onLogout={handleLogout} />
      ) : (
        <Header onOpenLogin={handleOpenLogin} />
      )}

      <Routes>
        <Route path="/" element={<AboutPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/centers" element={<ListCenters />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<DetailedInformation />} />
        <Route path="/vehicles" element={<VehicleManagement />} />
        <Route path="/vehicles/register" element={<VehicleRegistration />} />
        <Route path="/vehicles/:id" element={<VehicleDetails />} />
        <Route path="/inspections" element={<VehicleInspection />} />
        <Route path="/inspections/booking" element={<VehicleInspectionBooking />} />
        <Route path="/inspections/:id" element={<AppointmentDetails />} />
        <Route path="/test-notifications" element={<NotificationTest />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* Login Modal */}
      {showLoginModal && (
        <Login
          isOpen={showLoginModal}
          onClose={handleCloseLogin}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  )
}

export default App