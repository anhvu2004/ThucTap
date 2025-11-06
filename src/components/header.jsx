"use client"
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import logo from "../img/logo.png"
import "../styles/header.css"

export default function Header({ children, onOpenLogin }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLoginClick = () => {
    if (onOpenLogin) {
      onOpenLogin()
    } else {
      navigate('/login')
    }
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
      <header className="header">
        <div className="header-container">
          <div className="logo-section">
            <img src={logo} alt="Logo" className="logo-image" />
            <div className="logo-info">
              <p className="logo-title">CỤC ĐĂNG KIỂM VIỆT NAM</p>
              <p className="logo-subtitle">HỆ THỐNG BẢO HÀNH ĐĂNG KIỂM</p>
            </div>
          </div>

          <nav className="nav-menu">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Trang chủ
            </NavLink>
            <a
              href="#quy-trinh-dat-lich"
              onClick={handleScrollToProcess}
              className="nav-link"
            >
              Quy trình đặt lịch
            </a>
            <NavLink
              to="/news"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              Tin tức
            </NavLink>
            <button className="login-btn" onClick={handleLoginClick}>
              Đăng nhập/ Đăng ký
            </button>
          </nav>
        </div>
      </header>
      {children}
    </>
  )
}