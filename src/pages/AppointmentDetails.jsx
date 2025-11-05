import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ChevronLeft, Calendar, MapPin, Clock, Car, Trash2 } from "lucide-react"
import vehicleImage from "../img/ô.png"
import "../styles/appointmentDetails.css"

// Mock data for appointment details
const APPOINTMENT_DATA = {
  1: {
    id: 1,
    status: "waiting",
    statusText: "Chưa xác nhận",
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.99",
    vehicleType: "Xe ô tô con",
    manufacturer: "Huyndai",
    center: "TTĐK XCG 293D - Hà Nội",
    centerAddress: "Lô 24, cụm CN Yên Nghĩa, P. Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    bookingCode: "DK20250620001"
  },
  2: {
    id: 2,
    status: "confirmed",
    statusText: "Đã xác nhận",
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.98",
    vehicleType: "Xe tải 5 tấn",
    manufacturer: "Huyndai",
    center: "TTĐK XCG 293D - Hà Nội",
    centerAddress: "Lô 24, cụm CN Yên Nghĩa, P. Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    bookingCode: "DK20250620002"
  },
  3: {
    id: 3,
    status: "cancelled",
    statusText: "Đã hủy",
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.96",
    vehicleType: "Xe tải ô tô con",
    manufacturer: "Toyota",
    center: "TTĐK XCG 293D - Hà Nội",
    centerAddress: "Lô 24, cụm CN Yên Nghĩa, P. Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    bookingCode: "DK20250620003",
    cancelReason: "Khách hàng yêu cầu hủy"
  }
}

export default function AppointmentDetails() {
  const navigate = useNavigate()
  const { id } = useParams()
  const appointment = APPOINTMENT_DATA[id] || APPOINTMENT_DATA[1]
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [cancelReason, setCancelReason] = useState("")

  const handleCancelAppointment = () => {
    setShowCancelModal(true)
  }

  const confirmCancel = () => {
    if (!cancelReason) {
      alert("Vui lòng chọn lý do hủy lịch")
      return
    }
    // Handle cancel logic
    console.log("Appointment cancelled with reason:", cancelReason)
    setShowCancelModal(false)
    navigate("/inspections")
  }

  const getPlateColor = (status) => {
    switch (status) {
      case "confirmed":
        return "green"
      case "waiting":
        return "yellow"
      case "cancelled":
        return "blue"
      default:
        return "white"
    }
  }

  return (
    <div className="appointment-details-page">
      <div className="appointment-details-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate("/inspections")} className="breadcrumb-back">
            ← Quay lại danh sách
          </button>
          <span className="breadcrumb-current">Chi tiết lịch hẹn đăng kiểm</span>
        </div>

        <div className="details-wrapper">
          {/* Left Sidebar */}
          <div className="appointment-sidebar-left">
            <div className="sidebar-illustration">
              <img src={vehicleImage} alt="Vehicle" />
            </div>
            <div className="sidebar-content">
              <h3 className="sidebar-heading">Bắt đầu</h3>
              <p className="sidebar-text">
                Bằng việc đăng ký phương tiện để quản trị đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="appointment-main-content">
            {/* Header with time and cancel button */}
            <div className="appointment-main-header">
              <div className="appointment-time-header">
                <Calendar size={24} className="header-icon" />
                <div className="time-info">
                  <div className="time-slot-header">{appointment.time}</div>
                  <div className="time-date-header">{appointment.date}</div>
                </div>
              </div>
              {appointment.status !== "cancelled" && (
                <button className="btn-cancel-header" onClick={handleCancelAppointment}>
                  <Trash2 size={18} />
                  HUỶ LỊCH
                </button>
              )}
            </div>

            {/* Content Sections */}
            <div className="content-sections">
              {/* Status and Booking Code Section - Same Row */}
              <div className="detail-section-row">
                <div className="detail-section-half">
                  <h3 className="section-label">Trạng thái</h3>
                  <div className={`status-badge ${appointment.status}`}>
                    {appointment.status === "waiting" && "⚠ Chưa xác nhận"}
                    {appointment.status === "confirmed" && "✓ Đã xác nhận"}
                    {appointment.status === "cancelled" && "✕ Đã hủy"}
                  </div>
                </div>
                <div className="detail-section-half">
                  <h3 className="section-label">Mã đặt lịch</h3>
                  <div className="section-value">{appointment.bookingCode}</div>
                </div>
              </div>

              {/* Center */}
              <div className="detail-section">
                <h3 className="section-label">Trung tâm đăng kiểm</h3>
                <div className="section-value">{appointment.center}</div>
                <div className="section-subvalue">{appointment.centerAddress}</div>
              </div>

              {/* Payment */}
              <div className="detail-section">
                <h3 className="section-label">Nhận thanh toán qua</h3>
                <div className="section-value">Tiền mặt + Chuyển khoản</div>
              </div>

              {/* Vehicle Section */}
              <div className="detail-section vehicle-section">
                <h3 className="section-label">Phương tiện đăng ký</h3>
                <div className="vehicle-info-box">
                  <div className={`vehicle-plate-detail ${getPlateColor(appointment.status)}`}>
                    {appointment.licensePlate}
                  </div>
                  <div className="vehicle-type-detail">
                    <div className="vehicle-category">Xe Sản tải, phương tiện khác</div>
                    <div className="vehicle-model">MITSUBISHI TRITON</div>
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="detail-section">
                <h3 className="section-label">Người đăng ký</h3>
                <div className="section-value">NGUYỄN HUY CÔNG - 0979899100</div>
              </div>
            </div>

            {/* Instructions */}
            <div className="instructions-box">
              <p className="instructions-text">
                Vui lòng chú xác nhận lịch hẹn từ Trung tâm đăng kiểm và làm theo hướng dẫn!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="modal-content cancel-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon-warning">
              <span className="warning-icon">!</span>
            </div>
            <h3 className="modal-title-cancel">Xác nhận hủy lịch</h3>
            <p className="modal-subtitle">
              Bạn đang thực hiện hủy lịch đăng kiểm cho phương tiện: <strong>{appointment.licensePlate}</strong>
            </p>
            <p className="modal-text-cancel">Vui lòng chọn lý do hủy lịch</p>
            
            <div className="cancel-reasons">
              <label className="reason-option">
                <input
                  type="radio"
                  name="cancelReason"
                  value="Lorem Ipsum is simply dummy text of the printing"
                  checked={cancelReason === "Lorem Ipsum is simply dummy text of the printing"}
                  onChange={(e) => setCancelReason(e.target.value)}
                />
                <span className="reason-text">Lorem Ipsum is simply dummy text of the printing</span>
              </label>
              
              <label className="reason-option">
                <input
                  type="radio"
                  name="cancelReason"
                  value="Lorem Ipsum has been the industry's standard dummy text"
                  checked={cancelReason === "Lorem Ipsum has been the industry's standard dummy text"}
                  onChange={(e) => setCancelReason(e.target.value)}
                />
                <span className="reason-text">Lorem Ipsum has been the industry's standard dummy text</span>
              </label>
              
              <label className="reason-option">
                <input
                  type="radio"
                  name="cancelReason"
                  value="when an unknown printer took a galley of type"
                  checked={cancelReason === "when an unknown printer took a galley of type"}
                  onChange={(e) => setCancelReason(e.target.value)}
                />
                <span className="reason-text">when an unknown printer took a galley of type</span>
              </label>
              
              <label className="reason-option">
                <input
                  type="radio"
                  name="cancelReason"
                  value="It was popularised in the 1960s"
                  checked={cancelReason === "It was popularised in the 1960s"}
                  onChange={(e) => setCancelReason(e.target.value)}
                />
                <span className="reason-text">It was popularised in the 1960s</span>
              </label>
              
              <label className="reason-option">
                <input
                  type="radio"
                  name="cancelReason"
                  value="Lorem Ipsum passages"
                  checked={cancelReason === "Lorem Ipsum passages"}
                  onChange={(e) => setCancelReason(e.target.value)}
                />
                <span className="reason-text">Lorem Ipsum passages</span>
              </label>
            </div>

            <div className="modal-buttons-cancel">
              <button className="modal-btn btn-confirm-cancel" onClick={confirmCancel}>
                Xác nhận hủy lịch
              </button>
              <button className="modal-btn btn-skip" onClick={() => setShowCancelModal(false)}>
                BỎ QUA
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
