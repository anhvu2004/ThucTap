import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Calendar, ChevronRight } from "lucide-react"
import inspectionImage from "../img/dangkiphuongtien.png"
import "../styles/vehicleInspection.css"

// Mock data - change to [] to test empty state
const MOCK_APPOINTMENTS = [
  {
    id: 1,
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.99",
    vehicleType: "Xe ô tô con",
    manufacturer: "Huyndai",
    status: "waiting",
    statusText: "Chưa xác nhận",
    statusColor: "yellow"
  },
  {
    id: 2,
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.98",
    vehicleType: "Xe tải 5 tấn",
    manufacturer: "Huyndai",
    status: "confirmed",
    statusText: "Đã xác nhận",
    statusColor: "green"
  },
  {
    id: 3,
    time: "09:30 - 11:30",
    date: "Thứ 4, 20 tháng 6, 2025",
    licensePlate: "15A-000.96",
    vehicleType: "Xe tải ô tô con",
    manufacturer: "Toyota",
    status: "rejected",
    statusText: "Đã hủy",
    statusColor: "red"
  }
]

export default function VehicleInspection() {
  const navigate = useNavigate()
  const [appointments] = useState(MOCK_APPOINTMENTS)
  const hasAppointments = appointments && appointments.length > 0

  const handleScheduleClick = () => {
    // Navigate to booking page
    navigate("/inspections/booking")
  }

  return (
    <div className="inspection-page">
      <div className="inspection-container">
        <div className="inspection-header">
          <h1 className="inspection-title">Quản lý lịch hẹn đăng kiểm</h1>
          {hasAppointments && (
            <button className="btn-schedule-new" onClick={handleScheduleClick}>
              <Calendar size={18} />
              Đặt lịch đăng kiểm
            </button>
          )}
        </div>

        <div className="inspection-content">
          {!hasAppointments ? (
            <EmptyState onScheduleClick={handleScheduleClick} />
          ) : (
            <>
              <InspectionSidebar />
              <AppointmentList appointments={appointments} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function EmptyState({ onScheduleClick }) {
  return (
    <div className="empty-inspection-state">
      <div className="empty-inspection-illustration">
        <img src={inspectionImage} alt="Đặt lịch đăng kiểm" />
      </div>
      <h2 className="empty-inspection-title">Chưa có lịch hẹn đăng kiểm nào!</h2>
      <p className="empty-inspection-description">
        Vui lòng bắt đầu với <strong>đăng ký phương tiện</strong> và trải nghiệm đặt lịch đăng kiểm online.
      </p>
      <button className="btn-schedule-inspection" onClick={onScheduleClick}>
        <Calendar size={20} />
        Đặt lịch đăng kiểm
      </button>
    </div>
  )
}

function InspectionSidebar() {
  return (
    <div className="inspection-sidebar">
      <div className="sidebar-illustration">
        <img src={inspectionImage} alt="Đặt lịch đăng kiểm" />
      </div>
      <div className="sidebar-content">
        <h3 className="sidebar-heading">Bắt đầu</h3>
        <p className="sidebar-text">
          Bằng việc đăng ký phương tiện để quản trị đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
        </p>
      </div>
    </div>
  )
}

function AppointmentList({ appointments }) {
  const navigate = useNavigate()

  const handleAppointmentClick = (appointment) => {
    // Don't allow clicking on cancelled appointments
    if (appointment.status === "rejected") {
      return
    }
    navigate(`/inspections/${appointment.id}`)
  }

  const getPlateColor = (status) => {
    switch (status) {
      case "confirmed":
        return "green"
      case "waiting":
        return "yellow"
      case "rejected":
        return "blue"
      default:
        return "white"
    }
  }

  return (
    <div className="appointment-list">
      <div className="appointment-cards">
        {appointments.map((appointment) => (
          <div 
            key={appointment.id} 
            className={`appointment-card ${appointment.status === "rejected" ? "disabled" : ""}`}
            onClick={() => handleAppointmentClick(appointment)}
          >
            <div className="appointment-time">
              <Calendar size={20} className="time-icon" />
              <div className="time-details">
                <div className="time-slot">{appointment.time}</div>
                <div className="time-date">{appointment.date}</div>
              </div>
            </div>

            <div className="appointment-vehicle">
              <div className={`appointment-plate ${getPlateColor(appointment.status)}`}>
                {appointment.licensePlate}
              </div>
              <div className="vehicle-details">
                <div className="vehicle-type">{appointment.vehicleType}</div>
                <div className="vehicle-manufacturer">{appointment.manufacturer}</div>
              </div>
            </div>

            <div className="appointment-footer">
              <span className={`appointment-status ${appointment.statusColor}`}>
                {appointment.status === "waiting" && "⚠"}
                {appointment.status === "confirmed" && "✓"}
                {appointment.status === "rejected" && "●"}
                {appointment.statusText}
              </span>
              {appointment.status !== "rejected" && (
                <ChevronRight size={20} className="appointment-arrow" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
