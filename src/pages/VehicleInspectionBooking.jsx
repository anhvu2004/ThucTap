import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { OctagonAlert } from "lucide-react"
import DateTimeModal from "../components/DateTimeModal"
import bookingIllustration from "../img/dangkiphuongtien.png"
import "../styles/vehicleInspectionBooking.css"

export default function VehicleInspectionBooking() {
  const navigate = useNavigate()
  const [isNewVehicle, setIsNewVehicle] = useState(false)
  const [showDateModal, setShowDateModal] = useState(false)
  const [formData, setFormData] = useState({
    vehicleSelection: "",
    licensePlate: "",
    serialNumber: "",
    isOwner: false,
    color: "white",
    ownerIdNumber: "",
    ownerIdLink: "",
    area: "",
    center: "",
    inspectionDate: "",
    timeSlot: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle booking submission
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleDateTimeConfirm = (date, timeSlot) => {
    setFormData(prev => ({
      ...prev,
      inspectionDate: date,
      timeSlot: timeSlot
    }))
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate("/inspections")} className="breadcrumb-back">
            ← Quay lại danh sách
          </button>
          <span className="breadcrumb-current">Đặt lịch đăng kiểm</span>
        </div>

        <div className="booking-wrapper">
          {/* Left Sidebar */}
          <div className="booking-sidebar-left">
            <div className="sidebar-illustration">
              <img src={bookingIllustration} alt="Booking" />
            </div>
            <div className="sidebar-content">
              <h3 className="sidebar-heading">Bắt đầu</h3>
              <p className="sidebar-text">
                Bằng việc đăng ký phương tiện để quá trình đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
              </p>
            </div>
          </div>

          {/* Main Form */}
          <div className="booking-main-content">
            <form onSubmit={handleSubmit}>
              {/* Vehicle Information Section */}
              <div className="form-section">
                <h3 className="section-title">Nhập thông tin phương tiện</h3>
                
                {/* Vehicle Selection Dropdown and Checkbox in same row */}
                <div className="form-group-with-checkbox">
                  <div className="form-group-flex">
                    <label className="form-label">
                      Lựa chọn phương tiện <span className="required">*</span>
                    </label>
                    <select
                      name="vehicleSelection"
                      value={formData.vehicleSelection}
                      onChange={handleChange}
                      className="form-select"
                      disabled={isNewVehicle}
                    >
                      <option value="">Chọn</option>
                      <option value="30K-168.69">Xe ô tô con Toyota 30K - 168.69</option>
                      <option value="29A-123.45">Xe tải 5 tấn 29A - 123.45</option>
                    </select>
                  </div>

                  {/* New Vehicle Checkbox */}
                  <div className="form-group-checkbox-inline">
                    <input
                      type="checkbox"
                      id="newVehicle"
                      checked={isNewVehicle}
                      onChange={(e) => {
                        setIsNewVehicle(e.target.checked)
                        if (e.target.checked) {
                          setFormData(prev => ({ ...prev, vehicleSelection: "" }))
                        }
                      }}
                      className="form-checkbox"
                    />
                    <label htmlFor="newVehicle" className="checkbox-label">
                      Nhập thông tin xe mới
                    </label>
                  </div>
                </div>

                {/* New Vehicle Fields - Show when checkbox is checked */}
                {isNewVehicle && (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          Biển kiểm soát (Viết liền không dấu) <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="licensePlate"
                          value={formData.licensePlate}
                          onChange={handleChange}
                          placeholder="Ví dụ: 15A00099"
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">
                          Số khung <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="serialNumber"
                          value={formData.serialNumber}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-group-checkbox">
                      <input
                        type="checkbox"
                        id="isOwner"
                        name="isOwner"
                        checked={formData.isOwner}
                        onChange={handleChange}
                        className="form-checkbox"
                      />
                      <label htmlFor="isOwner" className="checkbox-label">
                        Xe đổi biến soạt
                      </label>
                    </div>

                    {/* Color Selection */}
                    <div className="form-group">
                      <label className="form-label">
                        Màu biển <span className="required">*</span>
                      </label>
                      <div className="color-options">
                        <label className="color-option">
                          <input
                            type="radio"
                            name="color"
                            value="white"
                            checked={formData.color === "white"}
                            onChange={handleChange}
                          />
                          <span className="color-box white"></span>
                          <span className="color-label">Biển Trắng</span>
                        </label>
                        <label className="color-option">
                          <input
                            type="radio"
                            name="color"
                            value="blue"
                            checked={formData.color === "blue"}
                            onChange={handleChange}
                          />
                          <span className="color-box blue"></span>
                          <span className="color-label">Biển Xanh</span>
                        </label>
                        <label className="color-option">
                          <input
                            type="radio"
                            name="color"
                            value="yellow"
                            checked={formData.color === "yellow"}
                            onChange={handleChange}
                          />
                          <span className="color-box yellow"></span>
                          <span className="color-label">Biển Vàng</span>
                        </label>
                      </div>
                    </div>

                    <div className="form-notice">
                      <OctagonAlert size={18} className="notice-icon" />
                      <span className="notice-label">
                        Nhập chính xác số khung theo Đăng ký/ Cà vẹt xe
                      </span>
                    </div>

                    {/* Owner Information */}
                    <div className="subsection">
                      <h4 className="subsection-title">Thông tin giấy chứng nhận đăng kiểm</h4>
                      <div className="form-group">
                        <label className="form-label">
                          Số seri GCN hiện tại <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="ownerIdNumber"
                          value={formData.ownerIdNumber}
                          onChange={handleChange}
                          placeholder="Ví dụ: DK-0123456"
                          className="form-input"
                        />
                      </div>
                      <div className="form-hint">
                        <span className="hint-icon">ⓘ</span>
                        <span className="hint-text">Hướng dẫn xem số seri GCN hiện tại</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Inspection Center Section */}
              <div className="form-section">
                <h3 className="section-title">Trung tâm đăng kiểm và thời gian</h3>
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Khu vực <span className="required">*</span>
                    </label>
                    <select
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">Hà Nội</option>
                      <option value="hanoi">Hà Nội</option>
                      <option value="hcm">TP. Hồ Chí Minh</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Trung tâm đăng kiểm <span className="required">*</span>
                    </label>
                    <select
                      name="center"
                      value={formData.center}
                      onChange={handleChange}
                      className="form-select"
                    >
                      <option value="">2930D - TTĐK XCG 2930D</option>
                      <option value="2930D">2930D - TTĐK XCG 2930D</option>
                      <option value="293D">293D - TTĐK XCG 293D</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Ngày đăng kiểm <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="inspectionDate"
                      value={formData.inspectionDate}
                      onClick={() => setShowDateModal(true)}
                      placeholder="Chọn"
                      className="form-input"
                      readOnly
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Khung giờ <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      name="timeSlot"
                      value={formData.timeSlot}
                      placeholder="Chọn"
                      className="form-input"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-submit-booking">
                Đặt lịch đăng kiểm
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Date & Time Selection Modal */}
      <DateTimeModal 
        isOpen={showDateModal}
        onClose={() => setShowDateModal(false)}
        onConfirm={handleDateTimeConfirm}
      />
    </div>
  )
}
