"use client"
import { useState, useEffect } from 'react'
import { Bell, ChevronDown, Truck } from 'lucide-react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import logo from "../img/logo.png"
import "../styles/headerUser.css"

export default function HeaderUser({ children, onLogout }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)
  const [userName, setUserName] = useState("Nguyễn Huy Công")
  const [userPhone, setUserPhone] = useState("*******734")
  const notificationCount = 3

  // Lấy thông tin user từ localStorage
  useEffect(() => {
    const storedUserName = localStorage.getItem('userName')
    const storedUserPhone = localStorage.getItem('userPhone')
    
    if (storedUserName) setUserName(storedUserName)
    if (storedUserPhone) {
      // Ẩn số điện thoại: chỉ hiện 3 số cuối
      const maskedPhone = '*******' + storedUserPhone.slice(-3)
      setUserPhone(maskedPhone)
    }
  }, [])

  const handleLogout = () => {
    if (onLogout) {
      onLogout()
      return
    }
    navigate('/about')
  }

  const handleScrollToProcess = (e) => {
    e.preventDefault()
    // Nếu đang ở trang chủ (AboutPage), scroll xuống
    if (location.pathname === '/' || location.pathname === '/about') {
      const element = document.getElementById('quy-trinh-dat-lich')
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else {
      // Nếu ở trang khác, navigate về trang chủ trước
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById('quy-trinh-dat-lich')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }

  return (
    <>
      <header className="header-user">
        <div className="header-user-container">
          {/* Logo Section */}
          <div className="logo-section">
            <img src={logo} alt="Logo" className="logo-image" />
            <div className="logo-info">
              <p className="logo-title">CỤC ĐĂNG KIỂM VIỆT NAM</p>
              <p className="logo-subtitle">HỆ THỐNG ĐẶT LỊCH ĐĂNG KIỂM</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="nav-menu">
            <NavLink to="/home" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Trang chủ
            </NavLink>
            <a
              href="#quy-trinh-dat-lich"
              onClick={handleScrollToProcess}
              className="nav-link"
            >
              Quy trình đăng kiểm
            </a>
            <NavLink to="/news" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Tin tức
            </NavLink>
          </nav>

          {/* User Section */}
          <div className="user-section">
            {/* Notification Bell */}
            <div className="notification-wrapper">
              <button className="notification-btn">
                <Bell size={20} />
                {notificationCount > 0 && (
                  <span className="notification-badge">{notificationCount}</span>
                )}
              </button>
            </div>

            {/* User Avatar & Info */}
            <div className="user-info-wrapper">
              <div 
                className="user-info"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <div className="user-avatar">
                  <span>{userName.charAt(0)}</span>
                </div>
                <div className="user-details">
                  <p className="user-name">{userName}</p>
                  <p className="user-phone">{userPhone}</p>
                </div>
                <ChevronDown size={16} className={`dropdown-icon ${showDropdown ? 'open' : ''}`} />
              </div>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="user-dropdown">
                  <button onClick={() => navigate('/profile')} className="dropdown-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span>Thông tin tài khoản</span>
                  </button>
                  <button onClick={() => navigate('/inspections')} className="dropdown-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>Quản lý lịch hẹn</span>
                  </button>
                  <button onClick={() => navigate('/vehicles')} className="dropdown-item">
                    <Truck size={20} />
                    <span>Quản lý phương tiện</span>
                  </button>
                  <hr className="dropdown-divider" />
                  <button onClick={handleLogout} className="dropdown-item logout">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                      <polyline points="16 17 21 12 16 7"></polyline>
                      <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {children}
    </>
  )
}
