import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import '../styles/registerBusiness.css'

const RegisterBusiness = ({ onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1) // 1: Info, 2: OTP, 3: Password
  const [registerData, setRegisterData] = useState({
    businessName: '',
    businessLicense: '',
    businessEmail: '',
    representativeName: '',
    representativePhone: ''
  })
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [countdown, setCountdown] = useState(60)
  const [passwordData, setPasswordData] = useState({
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')

  // Countdown timer for OTP
  useEffect(() => {
    if (currentStep === 2 && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [currentStep, countdown])

  // Handle input change for register form
  const handleRegisterInputChange = (e) => {
    const { name, value } = e.target
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  // Handle register continue
  const handleRegisterContinue = (e) => {
    e.preventDefault()
    if (!registerData.businessName.trim()) {
      setError('Vui lòng nhập tên doanh nghiệp')
      return
    }
    if (!registerData.businessLicense.trim()) {
      setError('Vui lòng nhập số giấy phép kinh doanh')
      return
    }
    if (!registerData.representativeName.trim()) {
      setError('Vui lòng nhập họ tên người đại diện')
      return
    }
    if (!registerData.representativePhone.trim() || registerData.representativePhone.length < 10) {
      setError('Vui lòng nhập số điện thoại hợp lệ')
      return
    }
    setError('')
    setCurrentStep(2)
    setCountdown(60)
  }

  // Handle OTP change
  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError('')

    // Auto focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }
  }

  // Handle OTP keydown
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus()
    }
  }

  // Handle verify OTP
  const handleVerifyOTP = (e) => {
    e.preventDefault()
    const otpValue = otp.join('')
    if (otpValue.length !== 6) {
      setError('Vui lòng nhập đầy đủ mã OTP')
      return
    }
    if (otpValue !== '456688') {
      setError('Mã OTP không chính xác')
      return
    }
    setError('')
    setCurrentStep(3)
  }

  // Handle resend OTP
  const handleResendOTP = () => {
    setOtp(['', '', '', '', '', ''])
    setCountdown(60)
    setError('')
  }

  // Handle password change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  // Handle create password
  const handleCreatePassword = (e) => {
    e.preventDefault()
    if (passwordData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }
    if (passwordData.password !== passwordData.confirmPassword) {
      setError('Mật khẩu không khớp')
      return
    }
    setError('')
    // Success callback
    if (onSuccess) {
      onSuccess()
    }
  }

  return (
    <div className="register-business-container">
      {/* Step 1: Register Information */}
      {currentStep === 1 && (
        <form onSubmit={handleRegisterContinue} className="register-business-form">
          <h2 className="register-business-title">Đăng ký tài khoản doanh nghiệp</h2>
          
          {error && (
            <div className="register-business-error">{error}</div>
          )}

          {/* Business Name Input */}
          <div className="floating-label-group">
            <input
              type="text"
              id="businessName"
              name="businessName"
              value={registerData.businessName}
              onChange={handleRegisterInputChange}
              className="floating-input"
              placeholder=" "
              required
            />
            <label htmlFor="businessName" className="floating-label">
              Tên doanh nghiệp <span className="required-star">*</span>
            </label>
          </div>

          {/* Business License Input */}
          <div className="floating-label-group">
            <input
              type="text"
              id="businessLicense"
              name="businessLicense"
              value={registerData.businessLicense}
              onChange={handleRegisterInputChange}
              className="floating-input"
              placeholder=" "
              required
            />
            <label htmlFor="businessLicense" className="floating-label">
              Số Giấy phép kinh doanh <span className="required-star">*</span>
            </label>
          </div>

          {/* Business Email Input */}
          <div className="floating-label-group">
            <input
              type="email"
              id="businessEmail"
              name="businessEmail"
              value={registerData.businessEmail}
              onChange={handleRegisterInputChange}
              className="floating-input"
              placeholder=" "
            />
            <label htmlFor="businessEmail" className="floating-label">
              Email doanh nghiệp
            </label>
          </div>

          {/* Representative Name Input */}
          <div className="floating-label-group">
            <input
              type="text"
              id="representativeName"
              name="representativeName"
              value={registerData.representativeName}
              onChange={handleRegisterInputChange}
              className="floating-input"
              placeholder=" "
              required
            />
            <label htmlFor="representativeName" className="floating-label">
              Họ tên người đại diện doanh nghiệp <span className="required-star">*</span>
            </label>
          </div>

          {/* Representative Phone Input */}
          <div className="floating-label-group">
            <input
              type="tel"
              id="representativePhone"
              name="representativePhone"
              value={registerData.representativePhone}
              onChange={handleRegisterInputChange}
              className="floating-input"
              placeholder=""
              required
            />
            <label htmlFor="representativePhone" className="floating-label">
              Số điện thoại người đại diện <span className="required-star">*</span>
            </label>
          </div>

          <button type="submit" className="register-business-btn">
            Tiếp tục
          </button>
        </form>
      )}

      {/* Step 2: OTP Verification */}
      {currentStep === 2 && (
        <form onSubmit={handleVerifyOTP} className="register-business-form">
          <h2 className="register-business-title">Xác thực OTP</h2>
          <p className="register-business-description">
            Nhập mã OTP đã được gửi tới số điện thoại:<br />
            <strong>******{registerData.representativePhone.slice(-4)}</strong>
          </p>
          
          {error && (
            <div className="register-business-error">{error}</div>
          )}

          {/* OTP Input Boxes */}
          <div className="otp-input-group">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                className="otp-input-box"
                autoFocus={index === 0}
              />
            ))}
          </div>

          {/* Countdown and Resend */}
          <div className="otp-resend-section">
            <span className="otp-countdown">Có hiệu lực trong: {countdown}s</span>
            {countdown === 0 && (
              <button 
                type="button" 
                className="otp-resend-btn"
                onClick={handleResendOTP}
              >
                Gửi lại OTP
              </button>
            )}
          </div>

          <button type="submit" className="register-business-btn">
            Xác nhận
          </button>
        </form>
      )}

      {/* Step 3: Create Password */}
      {currentStep === 3 && (
        <form onSubmit={handleCreatePassword} className="register-business-form">
          <h2 className="register-business-title">Thiết lập mật khẩu</h2>
          <p className="register-business-description">
            Thiết lập mật khẩu bao gồm 6 chữ số
          </p>

          {error && (
            <div className="register-business-error">{error}</div>
          )}

          {/* Password Input */}
          <div className="floating-label-group">
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="newPassword"
                name="password"
                value={passwordData.password}
                onChange={handlePasswordChange}
                className="floating-input"
                placeholder=" "
                required
              />
              <label htmlFor="newPassword" className="floating-label">
                Mật khẩu <span className="required-star">*</span>
              </label>
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="floating-label-group">
            <div className="password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmNewPassword"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="floating-input"
                placeholder=" "
                required
              />
              <label htmlFor="confirmNewPassword" className="floating-label">
                Nhập lại mật khẩu <span className="required-star">*</span>
              </label>
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="register-business-btn register-business-btn-success">
            Hoàn tất đăng ký
          </button>
        </form>
      )}
    </div>
  )
}

export default RegisterBusiness
