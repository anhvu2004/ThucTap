"use client"

import { useState } from "react"
import { ChevronDown, Calendar, Gauge, MapPin } from "lucide-react"
import { useNavigate } from "react-router-dom"
import Pa from "../components/pa"
import "../styles/about.css"

export default function Home() {
  const navigate = useNavigate()
  const [selectedArea, setSelectedArea] = useState("Khu vực")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const areas = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Cần Thơ", "Hải Phòng"]

  return (
    <>
      <main className="landing-container">
        <div className="content-wrapper">
          {/* Left Section */}
          <div className="left-section">
            <h1 className="main-title">
              Quản lý phương tiện
              <br />
              <span className="highlight-text">và đặt lịch đăng kiểm</span> để dễ dàng!
            </h1>

            <p className="description">
              Quản lý toàn bộ phương tiện của bạn một cách khoa học và an toàn. Ứng dụng giúp theo dõi tình trạng xe, lưu
              trữ số đăng kiểm, tự động nhắc nhở khi sắp đến hạn và hỗ trợ đặt lịch tại trung tâm phù hợp.
            </p>

            <div className="buttons-group">
              <button className="btn btn-primary" onClick={() => navigate('/inspections/booking')}>
                <Calendar size={20} />
                Đặt lịch đăng kiểm
              </button>
              <button className="btn btn-secondary" onClick={() => navigate('/vehicles')}>
                <Gauge size={20} />
                Quản lý phương tiện
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="right-section">
            <div className="search-card">
              <h2 className="card-title">Tra cứu trung tâm đăng kiểm</h2>

              <div className="form-group">
                <div className="dropdown-wrapper">
                  <button className="dropdown-button" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                    <MapPin size={18} className="dropdown-icon" />
                    <span>{selectedArea}</span>
                    <ChevronDown size={18} className="chevron" />
                  </button>

                  {isDropdownOpen && (
                    <div className="dropdown-menu">
                      {areas.map((area) => (
                        <button
                          key={area}
                          className="dropdown-item"
                          onClick={() => {
                            setSelectedArea(area)
                            setIsDropdownOpen(false)
                          }}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button className="btn-search" onClick={() => navigate('/centers')}>Tra cứu</button>

              <p className="card-description">
                Tìm trung tâm đăng kiểm gần nhất, xem thông tin chi tiết về các dịch vụ và lịch làm việc để lựa chọn phù
                hợp.
              </p>
            </div>
          </div>
        </div>
      </main>
      
      {/* Pa Component */}
      <Pa />
    </>
  )
}
