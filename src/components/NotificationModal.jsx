import React from 'react'
import { CheckCircle, AlertCircle, AlertTriangle, X } from 'lucide-react'
import '../styles/notificationModal.css'

const NotificationModal = ({ 
  isOpen, 
  onClose, 
  type = 'success', // 'success', 'error', 'warning'
  title,
  message,
  buttonText = 'Đồng ý',
  onButtonClick,
  showBackToHome = true
}) => {
  if (!isOpen) return null

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick()
    } else {
      onClose()
    }
  }

  const handleBackToHome = () => {
    onClose()
    // Navigate to home or trigger parent callback
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={60} className="notification-icon" />
      case 'error':
        return <AlertCircle size={60} className="notification-icon" />
      case 'warning':
        return <AlertTriangle size={60} className="notification-icon" />
      default:
        return <CheckCircle size={60} className="notification-icon" />
    }
  }

  const getTypeClass = () => {
    switch (type) {
      case 'success':
        return 'notification-success'
      case 'error':
        return 'notification-error'
      case 'warning':
        return 'notification-warning'
      default:
        return 'notification-success'
    }
  }

  return (
    <div className="notification-modal-overlay" onClick={onClose}>
      <div 
        className={`notification-modal ${getTypeClass()}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`notification-header notification-header-${type}`}>
          {getIcon()}
        </div>

        <div className="notification-body">
          <h2 className="notification-title">{title}</h2>
          {message && (
            <p className="notification-message">{message}</p>
          )}

          <button 
            className="notification-btn"
            onClick={handleButtonClick}
          >
            {buttonText}
          </button>

          {showBackToHome && (
            <button 
              className="notification-back-link"
              onClick={handleBackToHome}
            >
              QUAY LẠI TRANG CHỦ
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotificationModal
