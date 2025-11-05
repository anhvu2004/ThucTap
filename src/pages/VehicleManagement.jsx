"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Plus, Calendar } from "lucide-react"
import carImage from "../img/ô.png"
import emptyStateImage from "../img/dangkiphuongtien.png"
import "../styles/vehicleManagement.css"

// Mock data - có thể thay đổi để test 2 trạng thái
const MOCK_VEHICLES = [
  {
    id: 1,
    licensePlate: "15A-000.99",
    type: "Hyundai",
    registrationDate: "20/12/2025",
    status: "active",
    statusText: "Có thông báo cần sửa quan trọng"
  },
  {
    id: 2,
    licensePlate: "15A-000.99",
    type: "Hyundai",
    registrationDate: "20/12/2025",
    status: "active",
    statusText: "Có thông báo cần sửa quan trọng"
  },
  {
    id: 3,
    licensePlate: "15A-000.99",
    type: "Hyundai",
    registrationDate: "20/12/2025",
    status: "pending",
    statusText: "Phương tiện chưa có hồ sơ đăng kiểm"
  },
  {
    id: 4,
    licensePlate: "15A-000.99",
    type: "Hyundai",
    registrationDate: "-",
    status: "pending",
    statusText: "Phương tiện chưa có hồ sơ đăng kiểm"
  },
  {
    id: 5,
    licensePlate: "15A-000.99",
    type: "Hyundai",
    registrationDate: "-",
    status: "pending",
    statusText: "Phương tiện chưa có hồ sơ đăng kiểm"
  }
]

export default function VehicleManagement() {
  const navigate = useNavigate()
  // Đổi thành [] để test trạng thái không có phương tiện
  const [vehicles] = useState(MOCK_VEHICLES)
  const hasVehicles = vehicles && vehicles.length > 0

  const handleRegisterClick = () => {
    navigate("/vehicles/register")
  }

  return (
    <div className="vehicle-page">
      <div className="vehicle-container">
        <div className="vehicle-header">
          <h1 className="vehicle-title">Quản lý phương tiện</h1>
          {hasVehicles && (
            <button className="btn-add-vehicle" onClick={handleRegisterClick}>
              <Plus size={20} />
              Đăng ký phương tiện
            </button>
          )}
        </div>

        <div className="vehicle-content">
          {!hasVehicles ? (
            <EmptyState onRegisterClick={handleRegisterClick} />
          ) : (
            <>
              <VehicleInfo />
              <VehicleList vehicles={vehicles} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function EmptyState({ onRegisterClick }) {
  return (
    <div className="empty-state">
      <div className="empty-illustration">
        <img src={emptyStateImage} alt="Đăng ký phương tiện" />
      </div>
      <h2 className="empty-title">Chưa có phương tiện nào được đăng ký</h2>
      <p className="empty-description">
        Bắt đầu bằng việc đăng ký phương tiện để quản trị đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
      </p>
      <button className="btn-register" onClick={onRegisterClick}>
        <Plus size={20} />
        Đăng ký phương tiện
      </button>
    </div>
  )
}

function VehicleInfo() {
  return (
    <div className="vehicle-info-section">
      <div className="info-image">
        <img src={carImage} alt="Vehicle illustration" />
      </div>
      <div className="info-text">
        <h3 className="info-title">Bắt đầu</h3>
        <p className="info-description">
          Bằng việc đăng ký phương tiện để quản trị đặt lịch và theo dõi hạn đăng kiểm trở nên đơn giản hơn bao giờ hết.
        </p>
      </div>
    </div>
  )
}

function VehicleList({ vehicles }) {
  const navigate = useNavigate()

  const handleViewDetails = (vehicleId) => {
    navigate(`/vehicles/${vehicleId}`)
  }

  return (
    <div className="vehicle-list">
      <div className="vehicle-list-header">
        <h2 className="list-title">Phương tiện đã đăng ký</h2>
      </div>

      <div className="vehicle-cards">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className={`vehicle-card ${vehicle.status}`}>
            <div className="vehicle-card-header">
              <div className="vehicle-plate">
                <div className="plate-box">{vehicle.licensePlate}</div>
              </div>
              <button 
                className="vehicle-more"
                onClick={() => handleViewDetails(vehicle.id)}
              >
                ›
              </button>
            </div>

            <div className="vehicle-info">
              <div className="info-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span>Xe tải 5 tấn: <strong>{vehicle.type}</strong></span>
              </div>

              <div className="info-row">
                <Calendar size={16} />
                <span>Hạn đăng kiểm: <strong>{vehicle.registrationDate}</strong></span>
              </div>
            </div>

            <div className={`vehicle-status ${vehicle.status}`}>
              {vehicle.status === 'active' && (
                <span className="status-icon warning">⚠</span>
              )}
              {vehicle.status === 'pending' && (
                <span className="status-icon info">⚠</span>
              )}
              <span className="status-text">{vehicle.statusText}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
