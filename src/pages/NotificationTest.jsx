import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import NotificationModal from '../components/NotificationModal'
import '../styles/notificationTest.css'

export default function NotificationTest() {
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [modalConfig, setModalConfig] = useState({
    type: 'success',
    title: '',
    message: '',
    buttonText: 'Đồng ý'
  })

  // Case 1: Success - Đăng ký phương tiện thành công
  const handleSuccessCase = () => {
    setModalConfig({
      type: 'success',
      title: 'Đăng ký phương tiện thành công!',
      message: 'Giờ đây bạn có thể đặt lịch đăng kiểm, theo dõi hoặc nhận cảnh báo về hạn đăng kiểm với phương tiện đã đăng ký',
      buttonText: 'Đặt lịch đăng kiểm',
      onButtonClick: () => {
        setShowModal(false)
        navigate('/inspections/booking')
      }
    })
    setShowModal(true)
  }

  // Case 2: Error - Lỗi hệ thống
  const handleErrorCase = () => {
    setModalConfig({
      type: 'error',
      title: '[Erros mesage]',
      message: 'Vui lòng thực hiện theo gợi ý hoặc quay lại sau! Cảm ơn bạn đã sử dụng dịch vụ',
      buttonText: 'Đồng ý',
      onButtonClick: () => {
        setShowModal(false)
      }
    })
    setShowModal(true)
  }

  // Case 3: Warning - Chưa đến hạn đăng kiểm
  const handleWarningCase = () => {
    setModalConfig({
      type: 'warning',
      title: 'Thông báo!',
      message: 'Phương tiện 15A-000.18 chưa đến thời hạn cần đăng kiểm. Vui lòng đặt lịch trước thời hạn đăng kiểm 30 ngày',
      buttonText: 'Đồng ý',
      onButtonClick: () => {
        setShowModal(false)
      }
    })
    setShowModal(true)
  }

  return (
    <div className="notification-test-container">
      <div className="test-header">
        <h1>Test Notification Modal</h1>
        <p>Click vào các button để xem 3 loại thông báo khác nhau</p>
      </div>

      <div className="test-buttons-grid">
        {/* Success Case */}
        <div className="test-card test-card-success">
          <div className="test-card-icon">✓</div>
          <h3>Success Modal</h3>
          <p>Thông báo thành công - Màu xanh lá</p>
          <button 
            className="test-btn test-btn-success"
            onClick={handleSuccessCase}
          >
            Xem thông báo Success
          </button>
          <div className="test-info">
            <strong>Khi nào dùng:</strong>
            <ul>
              <li>Đăng ký phương tiện thành công</li>
              <li>Đặt lịch thành công</li>
              <li>Cập nhật thông tin thành công</li>
            </ul>
          </div>
        </div>

        {/* Error Case */}
        <div className="test-card test-card-error">
          <div className="test-card-icon">✕</div>
          <h3>Error Modal</h3>
          <p>Thông báo lỗi - Màu đỏ</p>
          <button 
            className="test-btn test-btn-error"
            onClick={handleErrorCase}
          >
            Xem thông báo Error
          </button>
          <div className="test-info">
            <strong>Khi nào dùng:</strong>
            <ul>
              <li>Lỗi hệ thống</li>
              <li>Thông tin không hợp lệ</li>
              <li>Không thể thực hiện thao tác</li>
            </ul>
          </div>
        </div>

        {/* Warning Case */}
        <div className="test-card test-card-warning">
          <div className="test-card-icon">!</div>
          <h3>Warning Modal</h3>
          <p>Thông báo cảnh báo - Màu vàng</p>
          <button 
            className="test-btn test-btn-warning"
            onClick={handleWarningCase}
          >
            Xem thông báo Warning
          </button>
          <div className="test-info">
            <strong>Khi nào dùng:</strong>
            <ul>
              <li>Chưa đến hạn đăng kiểm</li>
              <li>Cảnh báo vượt quá giới hạn</li>
              <li>Thông tin cần xác nhận</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Code Examples */}
      <div className="code-examples">
        <h2>Cách sử dụng trong code:</h2>
        
        <div className="code-block">
          <h4>1. Import component:</h4>
          <pre>{`import NotificationModal from '../components/NotificationModal'`}</pre>
        </div>

        <div className="code-block">
          <h4>2. Khai báo state:</h4>
          <pre>{`const [showModal, setShowModal] = useState(false)
const [modalType, setModalType] = useState('success')`}</pre>
        </div>

        <div className="code-block">
          <h4>3. Sử dụng component:</h4>
          <pre>{`<NotificationModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  type="success" // hoặc "error", "warning"
  title="Đăng ký phương tiện thành công!"
  message="Nội dung chi tiết..."
  buttonText="Đặt lịch đăng kiểm"
  onButtonClick={() => navigate('/inspections/booking')}
  showBackToHome={true}
/>`}</pre>
        </div>
      </div>

      {/* Notification Modal */}
      <NotificationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        buttonText={modalConfig.buttonText}
        onButtonClick={modalConfig.onButtonClick}
        showBackToHome={true}
      />
    </div>
  )
}
