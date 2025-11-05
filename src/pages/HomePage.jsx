"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronDown, MapPin, CalendarDays, RefreshCcw } from "lucide-react"
import RegistrationProcess from "../components/pa"
import lich from "../img/lich.png"
import o from "../img/ô.png"
import "../styles/home.css"

export default function Home() {
  const [selectedArea, setSelectedArea] = useState("Khu vực")
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const navigate = useNavigate()

  const areas = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Cần Thơ", "Hải Phòng"]

  return (
    <>
      <main className="landing-container">
        <div className="home-content-wrapper">
          {/* Card 1 - Lịch hẹn đăng kiểm */}
          <div className="stat-card-inline">
            <div className="stat-header-inline">
              <div className="stat-icon-inline">
                <img src={lich} alt="Lịch" style={{width: '70px', height: '70px', objectFit: 'contain'}} />
              </div>
              <div className="stat-title-group">
                <div className="stat-number-inline">0</div>
                <div className="stat-label-inline">Lịch hẹn đăng kiểm</div>
              </div>
            </div>
            <div className="stat-content-inline">
              <p className="stat-description-inline">
                Chủ động thời gian, đăng kiểm thuận tiện hơn bao giờ hết.
              </p>
              <button 
                className="stat-btn-inline stat-btn-primary-inline"
                onClick={() => navigate('/inspections/booking')}
              >
                <CalendarDays size={18} />
                Đặt lịch đăng kiểm
              </button>
            </div>
          </div>

          {/* Card 2 - Phương tiện đăng ký */}
          <div className="stat-card-inline">
            <div className="stat-header-inline">
              <div className="stat-icon-inline">
                <img src={o} alt="Ô tô" style={{width: '70px', height: '70px', objectFit: 'contain'}} />
              </div>
              <div className="stat-title-group">
                <div className="stat-number-inline">0</div>
                <div className="stat-label-inline">Phương tiện đăng ký</div>
              </div>
            </div>
            <div className="stat-content-inline">
              <p className="stat-description-inline">
                Quản lý toàn bộ phương tiện của bạn một cách khoa học và an toàn.
              </p>
              <button 
                className="stat-btn-inline stat-btn-secondary-inline"
                onClick={() => navigate('/vehicles')}
              >
                <RefreshCcw size={18} />
                Quản lý phương tiện
              </button>
            </div>
          </div>

          {/* Card 3 - Search Card */}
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

            <button
              className="btn-search"
              onClick={() => {
                const hasArea = selectedArea && selectedArea !== "Khu vực"
                const targetUrl = hasArea
                  ? `/centers?area=${encodeURIComponent(selectedArea)}`
                  : "/centers"
                navigate(targetUrl)
              }}
            >
              Tra cứu
            </button>

            <p className="card-description">
              Tìm trung tâm đăng kiểm gần nhất, xem thông tin chi tiết về các dịch vụ và lịch làm việc để lựa chọn phù hợp.
            </p>
          </div>
        </div>
      </main>

      <RegistrationProcess />
    </>
  )
}
