"use client"

import { useState } from "react"
import { Eye, EyeOff, X, User, Building2, ChevronRight, CheckCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"
import RegisterPersonal from "../components/RegisterPersonal"
import RegisterBusiness from "../components/RegisterBusiness"
import ForgotPassword from "../components/ForgotPassword"
import "../styles/Login.css"

// Tài khoản test cứng
const TEST_ACCOUNT = {
  phoneNumber: "0123456789",
  password: "123456"
}

export default function LoginModal({ isOpen = true, onClose, onLoginSuccess }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("login")
  const [showPassword, setShowPassword] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [password, setPassword] = useState("")
  const [accountType, setAccountType] = useState("personal")
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")
  const [showRegisterForm, setShowRegisterForm] = useState(false)
  const [showOTPForm, setShowOTPForm] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [registerData, setRegisterData] = useState({
    fullName: "",
    phoneNumber: ""
  })
  const [passwordData, setPasswordData] = useState({
    password: "",
    confirmPassword: ""
  })
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [countdown, setCountdown] = useState(60)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  
  // Mã OTP test cứng
  const CORRECT_OTP = "456688"

  if (!isOpen) return null

  const handleLogin = (e) => {
    e.preventDefault()
    setError("")

    // Kiểm tra tài khoản
    if (phoneNumber === TEST_ACCOUNT.phoneNumber && password === TEST_ACCOUNT.password) {
      // Đăng nhập thành công
      localStorage.setItem("isLoggedIn", "true")
      localStorage.setItem("userName", "Nguyễn Huy Công")
      localStorage.setItem("userPhone", phoneNumber)
      
      // Gọi callback để cập nhật state trong App
      if (onLoginSuccess) {
        onLoginSuccess()
      }
      
      alert("Đăng nhập thành công!")
      
      // Đóng modal và chuyển về trang chủ
      if (onClose) onClose()
      navigate("/")
    } else {
      // Sai tài khoản hoặc mật khẩu
      setError("Số điện thoại hoặc mật khẩu không đúng!")
    }
  }

  const handleRegisterInputChange = (e) => {
    const { name, value } = e.target
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRegisterContinue = (e) => {
    e.preventDefault()
    setError("")

    if (!registerData.fullName || !registerData.phoneNumber) {
      setError("Vui lòng điền đầy đủ thông tin!")
      return
    }

    if (registerData.phoneNumber.length < 10) {
      setError("Số điện thoại không hợp lệ!")
      return
    }

    // Chuyển sang form OTP
    setShowOTPForm(true)
    setCountdown(60)
    
    // Đếm ngược thời gian
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleOtpChange = (index, value) => {
    // Chỉ cho phép nhập số
    if (!/^\d*$/.test(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1) // Chỉ lấy ký tự cuối
    setOtp(newOtp)
    
    // Auto focus sang ô tiếp theo
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const handleOtpKeyDown = (index, e) => {
    // Xử lý phím Backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      if (prevInput) prevInput.focus()
    }
  }

  const handleVerifyOTP = (e) => {
    e.preventDefault()
    setError("")
    
    const enteredOTP = otp.join("")
    
    if (enteredOTP.length !== 6) {
      setError("Vui lòng nhập đầy đủ mã OTP!")
      return
    }
    
    if (enteredOTP === CORRECT_OTP) {
      // OTP đúng - Chuyển sang trang tạo mật khẩu
      setShowOTPForm(false)
      setShowPasswordForm(true)
    } else {
      setError("Mã OTP không chính xác!")
    }
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCreatePassword = (e) => {
    e.preventDefault()
    setError("")

    if (!passwordData.password || !passwordData.confirmPassword) {
      setError("Vui lòng điền đầy đủ thông tin!")
      return
    }

    if (passwordData.password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự!")
      return
    }

    if (passwordData.password !== passwordData.confirmPassword) {
      setError("Nhập lại mật khẩu không khớp!")
      return
    }

    // Tạo mật khẩu thành công
    setShowPasswordForm(false)
    setShowRegisterForm(false)
    setActiveTab("login")
    setSuccessMessage("Đăng ký tài khoản thành công! Tiếp tục đăng nhập để trải nghiệm tính năng")
    
    // Reset form
    setRegisterData({ fullName: "", phoneNumber: "" })
    setPasswordData({ password: "", confirmPassword: "" })
    setOtp(["", "", "", "", "", ""])
    
    // Tự động ẩn thông báo sau 5 giây
    setTimeout(() => {
      setSuccessMessage("")
    }, 5000)
  }

  const handleResendOTP = () => {
    setOtp(["", "", "", "", "", ""])
    setCountdown(60)
    alert("Đã gửi lại mã OTP đến số điện thoại: " + registerData.phoneNumber)
    
    // Đếm ngược lại
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  return (
    <div className="login-modal-overlay">
      <div className="login-modal-container">
        {/* Left Section - Image Only */}
        <div className="login-modal-left"></div>

        {/* Right Section - Form */}
        <div className="login-modal-right">
          <button className="login-modal-close" onClick={onClose}>
            <X size={24} />
          </button>

          {/* Tabs */}
          {!showRegisterForm && !showOTPForm && !showPasswordForm && (
            <div className="login-modal-tabs">
              <button
                className={`login-modal-tab ${activeTab === "login" ? "active" : ""}`}
                onClick={() => setActiveTab("login")}
              >
                Đăng nhập
              </button>
              <button
                className={`login-modal-tab ${activeTab === "register" ? "active" : ""}`}
                onClick={() => setActiveTab("register")}
              >
                Đăng ký tài khoản
              </button>
            </div>
          )}

          {/* Login Form */}
          {activeTab === "login" && (
            <form onSubmit={handleLogin} className="login-modal-form">
              <h2 className="login-modal-form-title">Đăng nhập hệ thống</h2>
              
              {/* Hiển thị thông báo thành công */}
              {successMessage && (
                <div className="login-success-message">
                  <CheckCircle size={24} className="success-icon" />
                  <span>{successMessage}</span>
                </div>
              )}
              
              {/* Hiển thị lỗi nếu có */}
              {error && (
                <div className="login-error-message">
                  {error}
                </div>
              )}

              {/* Phone Number Input */}
              <div className="floating-label-group">
                <input
                  type="tel"
                  id="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="floating-input"
                  required
                />
                <label htmlFor="phoneNumber" className="floating-label">
                  Số điện thoại
                </label>
              </div>

              {/* Password Input */}
              <div className="floating-label-group">
                <div className="login-modal-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="floating-input"
                    required
                  />
                  <label htmlFor="password" className="floating-label">
                    Mật khẩu
                  </label>
                  <button
                    type="button"
                    className="login-modal-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="login-modal-forgot-password">
                <a href="#forgot" onClick={(e) => {
                  e.preventDefault()
                  setShowForgotPassword(true)
                }}>Quên mật khẩu?</a>
              </div>

              <button type="submit" className="login-modal-submit-btn">
                Đăng nhập
              </button>
            </form>
          )}

          {/* Register Form */}
          {activeTab === "register" && !showRegisterForm && (
            <form className="login-modal-form">
              <h2 className="login-modal-form-title">Đăng ký tài khoản</h2>
              <p className="login-modal-form-description">Vui lòng chọn loại tài khoản</p>

              <div className="login-modal-account-type-group">
                <button
                  type="button"
                  className={`login-modal-account-type-btn ${accountType === "personal" ? "active" : ""}`}
                  onClick={() => {
                    setAccountType("personal")
                    setShowRegisterForm(true)
                  }}
                >
                  <User size={20} />
                  <span>Tài khoản cá nhân</span>
                  <ChevronRight size={20} className="arrow-icon" />
                </button>

                <button
                  type="button"
                  className={`login-modal-account-type-btn ${accountType === "business" ? "active" : ""}`}
                  onClick={() => {
                    setAccountType("business")
                    setShowRegisterForm(true)
                  }}
                >
                  <Building2 size={20} />
                  <span>Tài khoản doanh nghiệp</span>
                  <ChevronRight size={20} className="arrow-icon" />
                </button>
              </div>
            </form>
          )}

          {/* Register Personal Component */}
          {activeTab === "register" && showRegisterForm && accountType === "personal" && (
            <RegisterPersonal 
              onClose={onClose}
              onSuccess={() => {
                setShowRegisterForm(false)
                setActiveTab("login")
                setSuccessMessage("Đăng ký tài khoản thành công! Tiếp tục đăng nhập để trải nghiệm tính năng")
                setTimeout(() => setSuccessMessage(""), 5000)
              }}
            />
          )}

          {/* Register Business Component */}
          {activeTab === "register" && showRegisterForm && accountType === "business" && (
            <RegisterBusiness 
              onClose={onClose}
              onSuccess={() => {
                setShowRegisterForm(false)
                setActiveTab("login")
                setSuccessMessage("Đăng ký tài khoản thành công! Tiếp tục đăng nhập để trải nghiệm tính năng")
                setTimeout(() => setSuccessMessage(""), 5000)
              }}
            />
          )}

        </div>
      </div>

      {/* Forgot Password Modal */}
      <ForgotPassword
        isOpen={showForgotPassword}
        onClose={() => setShowForgotPassword(false)}
        onSuccess={() => {
          setShowForgotPassword(false)
          setSuccessMessage("Đặt lại mật khẩu thành công! Vui lòng đăng nhập với mật khẩu mới")
          setTimeout(() => setSuccessMessage(""), 5000)
        }}
      />
    </div>
  )
}
