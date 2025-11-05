import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronLeft } from "lucide-react"
import NotificationModal from "../components/NotificationModal"
import vehicleImage from "../img/ô.png"
import "../styles/vehicleRegistration.css"

export default function VehicleRegistration() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    licensePlate: "",
    serialNumber: "",
    isVehicleChanged: false,
    colorCode: "white",
    gcnSerial: ""
  })
  const [showModal, setShowModal] = useState(false)
  const [modalConfig, setModalConfig] = useState({
    type: 'success',
    title: '',
    message: '',
    buttonText: 'Đồng ý',
    onButtonClick: null
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Case 1: Success - Biển số 15A00018 hoặc bắt đầu bằng 29 hoặc 30
    if (formData.licensePlate === "15A00018" || 
        formData.licensePlate.startsWith("29") || 
        formData.licensePlate.startsWith("30")) {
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
      return
    }
    
    // Case 2: Warning - Biển số 25A00019 hoặc bắt đầu bằng 25
    if (formData.licensePlate === "25A00019" || formData.licensePlate.startsWith("25")) {
      setModalConfig({
        type: 'warning',
        title: 'Thông báo!',
        message: `Phương tiện ${formData.licensePlate} chưa đến thời hạn cần đăng kiểm. Vui lòng đặt lịch trước thời hạn đăng kiểm 30 ngày`,
        buttonText: 'Đồng ý',
        onButtonClick: () => {
          setShowModal(false)
        }
      })
      setShowModal(true)
      return
    }
    
    // Case 3: Error - Các trường hợp khác hoặc số seri GCN không khớp
    if (formData.gcnSerial && !formData.licensePlate.includes(formData.gcnSerial.substring(0, 2))) {
      setModalConfig({
        type: 'error',
        title: '[Lỗi không khớp thông tin]',
        message: 'Số seri GCN không trùng khớp với biển số xe. Vui lòng kiểm tra lại thông tin!',
        buttonText: 'Đồng ý',
        onButtonClick: () => {
          setShowModal(false)
        }
      })
      setShowModal(true)
      return
    }
    
    // Default Error - Các trường hợp khác
    setModalConfig({
      type: 'error',
      title: '[Lỗi hệ thống]',
      message: 'Vui lòng thực hiện theo gợi ý hoặc quay lại sau! Cảm ơn bạn đã sử dụng dịch vụ',
      buttonText: 'Đồng ý',
      onButtonClick: () => {
        setShowModal(false)
      }
    })
    setShowModal(true)
  }

  return (
    <div className="registration-page">
      <div className="registration-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate("/vehicles")} className="breadcrumb-back">
            ← Quay lại danh sách
          </button>
          <span className="breadcrumb-current">Đăng ký phương tiện</span>
        </div>

        <div className="registration-content">
          {/* Left side - Image and Info */}
          <div className="registration-sidebar">
            <div className="sidebar-image">
              <img src={vehicleImage} alt="Đăng ký phương tiện" />
            </div>
            <div className="sidebar-info">
              <h3 className="sidebar-title">Bắt đầu</h3>
              <p className="sidebar-description">
                Bằng việc đăng ký phương tiện để quản trị đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
              </p>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="registration-form-wrapper">
            <form onSubmit={handleSubmit} className="registration-form">
              {/* Nhập thông tin phương tiện */}
              <div className="form-section">
                <h2 className="section-title">Nhập thông tin phương tiện</h2>
                
                <div className="form-row-inline">
                  <div className="form-group flex-1">
                    <label className="form-label">
                      Biển kiểm soát (Viết liền không dấu) <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="licensePlate"
                      placeholder="Ví dụ: 15A00018"
                      value={formData.licensePlate}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label className="form-label">
                      Số khung <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="serialNumber"
                      value={formData.serialNumber}
                      onChange={handleInputChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="isVehicleChanged"
                      checked={formData.isVehicleChanged}
                      onChange={handleInputChange}
                      className="form-checkbox"
                    />
                    <span>Xe đổi biển kiểm soát</span>
                  </label>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Màu biển <span className="required">*</span>
                  </label>
                  <div className="color-options">
                    <label className="color-option">
                      <input
                        type="radio"
                        name="colorCode"
                        value="white"
                        checked={formData.colorCode === "white"}
                        onChange={handleInputChange}
                      />
                      <span className="color-box white"></span>
                      <span className="color-text">Biển Trắng</span>
                    </label>
                    <label className="color-option">
                      <input
                        type="radio"
                        name="colorCode"
                        value="blue"
                        checked={formData.colorCode === "blue"}
                        onChange={handleInputChange}
                      />
                      <span className="color-box blue"></span>
                      <span className="color-text">Biển Xanh</span>
                    </label>
                    <label className="color-option">
                      <input
                        type="radio"
                        name="colorCode"
                        value="yellow"
                        checked={formData.colorCode === "yellow"}
                        onChange={handleInputChange}
                      />
                      <span className="color-box yellow"></span>
                      <span className="color-text">Biển Vàng</span>
                    </label>
                  </div>
                  <p className="form-hint">
                    <span className="hint-icon">ℹ️</span>
                    Nhập chính xác số khung theo Đăng ký/ Cà vẹt xe
                  </p>
                </div>
              </div>

              {/* Thông tin giấy chứng nhận đăng kiểm */}
              <div className="form-section">
                <h2 className="section-title">Thông tin giấy chứng nhận đăng kiểm</h2>
                
                <div className="form-group">
                  <label className="form-label">
                    Số seri GCN hiện tại <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    name="gcnSerial"
                    placeholder="Ví dụ: DA-0123456"
                    value={formData.gcnSerial}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                  <a href="https://bfcmoney.vn/tra-cuu-cavet-xe-may-o-to-online" className="form-link">
                    <span className="link-icon">ℹ️</span>
                    Hướng dẫn xem số seri GCN hiện tại
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-submit">
                Đăng ký phương tiện
              </button>
            </form>
          </div>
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
