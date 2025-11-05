import React, { useState, useEffect } from 'react'
import { Eye, EyeOff, X } from 'lucide-react'
import '../styles/forgotPassword.css'

const ForgotPassword = ({ isOpen, onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1) // 1: Phone, 2: OTP, 3: New Password
  const [phoneNumber, setPhoneNumber] = useState('')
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

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1)
      setPhoneNumber('')
      setOtp(['', '', '', '', '', ''])
      setPasswordData({ password: '', confirmPassword: '' })
      setCountdown(60)
      setError('')
    }
  }, [isOpen])

  if (!isOpen) return null

  // Handle phone number submit
  const handlePhoneSubmit = (e) => {
    e.preventDefault()
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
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
      document.getElementById(`forgot-otp-${index + 1}`)?.focus()
    }
  }

  // Handle OTP keydown
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`forgot-otp-${index - 1}`)?.focus()
    }
  }

  // Handle OTP submit
  const handleOtpSubmit = (e) => {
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

  // Handle password submit
  const handlePasswordSubmit = (e) => {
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
    // Success - reset password
    if (onSuccess) {
      onSuccess()
    }
    onClose()
  }

  return (
    <div className="forgot-password-overlay" onClick={onClose}>
      <div className="forgot-password-modal" onClick={(e) => e.stopPropagation()}>
        {/* Left Side - Background Image Only */}
        <div className="forgot-password-left">
        </div>

        {/* Right Side - Form */}
        <div className="forgot-password-right">
          <button className="forgot-password-close" onClick={onClose}>
            <X size={24} />
          </button>

          {/* Step 1: Phone Number */}
          {currentStep === 1 && (
            <form onSubmit={handlePhoneSubmit} className="forgot-password-form">
              <h2 className="forgot-password-title">Quên mật khẩu</h2>
              <p className="forgot-password-description">
                Vui lòng nhập số điện thoại đăng ký tài khoản
              </p>

              {error && (
                <div className="forgot-password-error">{error}</div>
              )}

              <div className="floating-label-group">
                <input
                  type="tel"
                  id="forgotPhone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="floating-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="forgotPhone" className="floating-label">
                  Số điện thoại <span className="required-star">*</span>
                </label>
              </div>

              <button type="submit" className="forgot-password-btn">
                Tiếp tục
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {currentStep === 2 && (
            <form onSubmit={handleOtpSubmit} className="forgot-password-form">
              <h2 className="forgot-password-title">Xác thực OTP</h2>
              <p className="forgot-password-description">
                Nhập mã OTP đã được gửi tới số điện thoại:<br />
                <strong>******{phoneNumber.slice(-4)}</strong>
              </p>

              {error && (
                <div className="forgot-password-error">{error}</div>
              )}

              <div className="otp-input-group">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`forgot-otp-${index}`}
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

              <button type="submit" className="forgot-password-btn">
                Xác nhận
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {currentStep === 3 && (
            <form onSubmit={handlePasswordSubmit} className="forgot-password-form">
              <h2 className="forgot-password-title">Thiết lập mật khẩu mới</h2>
              <p className="forgot-password-description">
                Thiết lập mật khẩu bao gồm 6 chữ số
              </p>

              {error && (
                <div className="forgot-password-error">{error}</div>
              )}

              {/* New Password */}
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
                    Mật khẩu mới <span className="required-star">*</span>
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

              {/* Confirm Password */}
              <div className="floating-label-group">
                <div className="password-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="floating-input"
                    placeholder=" "
                    required
                  />
                  <label htmlFor="confirmPassword" className="floating-label">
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

              <button type="submit" className="forgot-password-btn">
                Xác nhận
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
