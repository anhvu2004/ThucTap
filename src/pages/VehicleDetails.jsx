import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ChevronLeft, Trash2, Calendar } from "lucide-react"
import "../styles/vehicleDetails.css"

// Mock data for vehicle details
const VEHICLE_DATA = {
  licensePlate: "15A-000.99",
  vehicleType: "Xe tải 5 tấn",
  manufacturer: "Huyndai",
  serialNumber: "000000000000000000",
  gcnSerial: "DA-1234567",
  expiryDate: "Ngày 20 tháng 6, 2025",
  registrationCenter: "TTĐK XCG 293D - Hà Nội - Lô 24, cụm CN Yên Nghĩa, P. Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội"
}

const INSPECTION_HISTORY = [
  {
    id: 1,
    date: "20/07/2023",
    center: "TTĐK XCG 293D - Hà Nội - Lô 24, cụm CN Yên Nghĩa, P. Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    status: "ĐẠT",
    statusType: "passed"
  },
  {
    id: 2,
    date: "20/07/2021",
    center: "TTĐK XCG 293D - Hà Nội - Lô 24, cụm CN Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    status: "ĐẠT",
    statusType: "passed"
  },
  {
    id: 3,
    date: "10/07/2019",
    center: "TTĐK XCG 293D - Hà Nối - Lô 24, cụm CN Yên Nghĩa, Q. Hà Đông, Tp. Hà Nội",
    status: "KHÔNG ĐẠT",
    statusType: "failed",
    reasons: [
      "- Đèn lùi biển lái không sáng",
      "- Đèn chiếu sáng phía trước không đúng nguyên bản nhà sản xuất"
    ]
  }
]

export default function VehicleDetails() {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <div className="vehicle-details-page">
      <div className="vehicle-details-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate("/vehicles")} className="breadcrumb-back">
            ← Quay lại danh sách
          </button>
          <span className="breadcrumb-current">Chi tiết phương tiện</span>
        </div>

        <div className="details-content">
          {/* Left side - Vehicle Information */}
          <div className="vehicle-info-panel">
            <h2 className="panel-title">Thông tin phương tiện</h2>

            {/* License Plate */}
            <div className="license-plate-card">
              <div className="plate-display">
                <div className="plate-number">{VEHICLE_DATA.licensePlate}</div>
                <div className="vehicle-model">
                  <div className="model-label">{VEHICLE_DATA.vehicleType}</div>
                  <div className="manufacturer">{VEHICLE_DATA.manufacturer}</div>
                </div>
              </div>
              <button className="delete-btn">
                <Trash2 size={18} />
              </button>
            </div>

            {/* Vehicle Details */}
            <div className="info-grid">
              <div className="info-item">
                <label className="info-label">Số khung</label>
                <div className="info-value">{VEHICLE_DATA.serialNumber}</div>
              </div>

              <div className="info-item-row">
                <div className="info-item">
                  <label className="info-label">Số Seri GCN hiện tại</label>
                  <div className="info-value">{VEHICLE_DATA.gcnSerial}</div>
                </div>
                <div className="info-item">
                  <label className="info-label">Hạn đăng kiểm</label>
                  <div className="info-value">{VEHICLE_DATA.expiryDate}</div>
                </div>
              </div>

              <div className="info-item">
                <label className="info-label">Trung tâm đăng kiểm (lần gần nhất)</label>
                <div className="info-value">{VEHICLE_DATA.registrationCenter}</div>
              </div>
            </div>

            {/* Schedule Button */}
            <button className="btn-schedule" onClick={() => navigate("/inspections/booking")}>
              <Calendar size={20} />
              Đặt lịch đăng kiểm
            </button>
          </div>

          {/* Right side - Inspection History */}
          <div className="history-panel">
            <h2 className="panel-title">Lịch sử kiểm định</h2>

            <div className="history-timeline">
              {INSPECTION_HISTORY.map((record) => (
                <div key={record.id} className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                    {record.id !== INSPECTION_HISTORY.length && (
                      <div className="timeline-line"></div>
                    )}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-date">{record.date}</div>
                    <div className="timeline-card">
                      <div className="timeline-header">
                        <span className="timeline-label">Trung tâm đăng kiểm</span>
                      </div>
                      <div className="timeline-center">{record.center}</div>
                      <div className="timeline-result">
                        <span className="result-label">Kết quả đăng kiểm</span>
                        <span className={`result-status ${record.statusType}`}>
                          {record.status}
                        </span>
                      </div>
                      {record.reasons && (
                        <div className="failure-reasons">
                          {record.reasons.map((reason, index) => (
                            <div key={index} className="reason-text">{reason}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
