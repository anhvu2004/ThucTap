"use client"

import { Fragment, useState } from "react"
import { Link } from "react-router-dom"
import ic1 from "../img/ic1.png"
import ic2 from "../img/ic2.png"
import ic3 from "../img/ic3.png"
import dexuatkiennghi from "../img/dexuatkiennghi.png"
import tracuuthongtin from "../img/tracuuthongtin.png"
import dt from "../img/dt.png"
import thoisu1 from "../img/thoisu1.jpg"
import thoisu2 from "../img/thoisu2.jpg"
import thoisu3 from "../img/thoisu3.jpg"
import maQR from "../img/maQZ.png"
import appstore from "../img/appstore.png"
import ggplay from "../img/ggplay.png"
import logo from "../img/logo.png"
import logoCA from "../img/logoCA.png"
import logoHangHai from "../img/logoHangHai.png"
import logoHangKhong from "../img/logoHangKhong.png"
import "../styles/pa.css"

const steps = [
  {
    id: "register",
    title: "Đăng ký phương tiện",
    description: "Nhập thông tin chính xác theo thông tin ghi trên đăng ký/ cá vệ xe",
    icon: ic1,
    color: "blue",
  },
  {
    id: "select",
    title: "Chọn Trung tâm và thời gian",
    description: "Lựa chọn Trung tâm đăng kiểm, ngày và khoảng giờ phù hợp",
    icon: ic2,
    color: "blue",
  },
  {
    id: "confirm",
    title: "Xác nhận lịch hẹn",
    description: "Xác nhận thông tin và nhận thông báo lịch hẹn từ hệ thống",
    icon: ic3,
    color: "green",
  },
]

export default function RegistrationProcess() {
  return (
    <main className="main-container" id="quy-trinh-dat-lich">
      {/* Header Section */}
      <div className="header-section">
        <h1 className="header-title">Quy trình đặt lịch đăng kiểm</h1>
      </div>

      {/* Steps Section */}
      <div className="steps-container">
        <div className="steps-visual">
          {steps.map((step, index) => (
            <Fragment key={`visual-${step.id}`}>
              <div className="step-visual-item">
                <div className={`step-icon step-icon-${step.color}`}>
                  <img src={step.icon} alt={step.title} className="step-icon-image" />
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="connector">
                  <span className={`dot dot-${step.color}`}></span>
                  <span className="connector-gap"></span>
                  <span className={`dot dot-${steps[index + 1].color}`}></span>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <div className="steps-details">
          {steps.map((step) => (
            <div key={`detail-${step.id}`} className="step-item">
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Info Cards Section */}
        <div className="info-cards-grid">
          {/* Left Card */}
          <div className="info-card">
            <div className="card-illustration">
              <img src={dexuatkiennghi} alt="Đề xuất kiến nghị" />
            </div>
            <div className="card-copy">
              <h4 className="card-title">Gửi đề xuất kiến nghị</h4>
              <p className="card-description">Chủ phương tiện gửi đề xuất kiến nghị (nếu có) tới Cục Đăng Kiểm</p>
              <button className="btn-outline">Gửi đề xuất kiến nghị</button>
            </div>
          </div>

          {/* Right Card */}
          <div className="info-card">
            <div className="card-illustration">
              <img src={tracuuthongtin} alt="Tra cứu thông tin" />
            </div>
            <div className="card-copy">
              <h4 className="card-title">Tra cứu thông tin vi phạm</h4>
              <p className="card-description">
                Thông tin vi phạm được cập nhật thường xuyên từ Cổng thông tin điện tử Cục CSGT
              </p>
              <button className="btn-outline">Tra cứu ngay</button>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <FAQSection />
        </div>
      </section>

      <AppPromotionSection />
      
      <NewsSection />
      
      <FooterSection />
    </main>
  )
}

const faqItems = [
  {
    id: "limit",
    question: "Số lượng lịch hẹn của người dùng quá giới hạn?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
  },
  {
    id: "gcn",
    question: "Số seri GCN không trùng khớp với BSX",
  },
  {
    id: "lock",
    question: "Tài khoản bị khóa chức năng đặt lịch",
  },
  {
    id: "invalid",
    question: "Tại sao có thông báo biến số xe không hợp lệ?",
  },
  {
    id: "manage",
    question: "Tôi được quản lý tối đa bao nhiêu phương tiện?",
  },
  {
    id: "new",
    question: "Đăng kiểm cho xe mới",
  },
]

function FAQSection() {
  const [expandedId, setExpandedId] = useState("limit")

  return (
    <div className="faq-wrapper">
      <div className="faq-container">
        <div className="faq-left-box">
        </div>

        <div className="faq-right-area">
          {faqItems.map((item) => (
            <div key={item.id} className="faq-item">
              <button onClick={() => setExpandedId(expandedId === item.id ? "" : item.id)} className="faq-button">
                <span className="faq-question">{item.question}</span>
                <svg
                  className={`faq-chevron ${expandedId === item.id ? "rotated" : ""}`}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              {expandedId === item.id && item.answer && (
                <div className="faq-answer">
                  <p className="faq-answer-text">{item.answer}</p>
                  <p className="faq-answer-secondary">
                    Lorem Ipsum has been the industry's standard dummy{" "}
                    <a href="#" className="faq-link">
                      text ever since the 1500s
                    </a>
                    , when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AppPromotionSection() {
  return (
    <section className="app-section">
      <div className="app-container">
        <div className="app-grid">
          <div className="app-content">
            <h2 className="app-title">Tải xuống ứng dụng để đặt, quản lý lịch và nhận thông báo báo nhắc lịch hẹn</h2>

            <div className="app-download-section">
              <div className="qr-code-container">
                <div className="qr-code-box">
                  <img src={maQR} alt="QR Code" style={{width: '100%', height: '100%', objectFit: 'contain'}} />
                </div>
              </div>

              <div className="download-buttons">
                <p className="download-label">Quét mã hoặc tải ứng dụng tại đây</p>
                <button className="btn-download btn-google-play">
                  <img src={ggplay} alt="Google Play" style={{width: '120px', height: 'auto'}} />
                </button>
                <button className="btn-download btn-app-store">
                  <img src={appstore} alt="App Store" style={{width: '120px', height: 'auto'}} />
                </button>
              </div>
            </div>
          </div>

          <div className="phone-mockups">
            <img src={dt} alt="Phone mockup" style={{width: '100%', height: 'auto'}} />
          </div>
        </div>
      </div>
    </section>
  )
}

function NewsSection() {
  const newsItems = [
    {
      id: 1,
      date: "22 Tháng 6, 2024",
      title: "Đăng bộ Cục ĐKVN: Sơ kết công tác 6 tháng đầu năm, triển khai nhiệm vụ...",
  image: thoisu1,
      href: "/news",
    },
    {
      id: 2,
      date: "20 Tháng 6, 2024",
      title: "Thông tư số 16 gỡ vướng đăng kiểm phương tiện thủy nội địa",
  image: thoisu2,
      href: "/news",
    },
    {
      id: 3,
      date: "19 Tháng 6, 2024",
      title: "Nghị định 30: Huy động tối đa nguồn lực đáp ứng nhu cầu kiểm định xe cơ giới",
  image: thoisu3,
      href: "/news",
    }
  ]

  return (
    <section className="news-section">
      <div className="news-container">
        <div className="news-header">
          <h2 className="news-title">Thông tin từ Cục Đăng Kiểm</h2>
          <Link to="/news" className="view-all-link">
            Xem tất cả →
          </Link>
        </div>

        <div className="news-grid">
          {newsItems.map((item) => (
            <Link key={item.id} to={item.href} className="news-card">
              <div className="news-image-wrapper">
                <img src={item.image} alt={item.title} className="news-image" />
              </div>
              <div className="news-content">
                <p className="news-date">{item.date}</p>
                <h3 className="news-card-title">{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="links-section">
          <h3 className="links-title">LIÊN KẾT WEBSITE</h3>
          <div className="links-grid">
            <a href="#" className="link-badge">
              <img src={logo} alt="Cục Đăng Kiểm Việt Nam" className="link-logo" />
              <span className="link-text">CỔNG THÔNG TIN<br/>CỤC ĐĂNG KIỂM VIỆT NAM</span>
            </a>
            <a href="#" className="link-badge">
              <img src={logoCA} alt="Bộ Giao Thông Vận Tải" className="link-logo" />
              <span className="link-text">CỔNG THÔNG TIN<br/>BỘ GIAO THÔNG VẬN TẢI</span>
            </a>
            <a href="#" className="link-badge">
              <img src={logoHangHai} alt="Cục Hàng Hải" className="link-logo" />
              <span className="link-text">CỤC HÀNG HẢI</span>
            </a>
            <a href="#" className="link-badge aviation">
              <img src={logoHangKhong} alt="Cục Hàng Không" className="link-logo" />
              <span className="link-text">CỤC HÀNG KHÔNG</span>
            </a>
            <a href="#" className="link-badge public-service">
              <img src={logoCA} alt="Cổng Dịch Vụ Công Quốc Gia" className="link-logo" />
              <span className="link-text">CỔNG DỊCH VỤ CÔNG<br/>QUỐC GIA</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function FooterSection() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo và thông tin */}
          <div className="footer-column">
            <div className="footer-logo-section">
              <div className="footer-logo-badge">
                <img src={logo} alt="Logo" style={{width: '100%', height: '100%', objectFit: 'contain'}} />
              </div>
              <div>
                <h3 className="footer-org-name">Cục Đăng kiểm Việt Nam</h3>
                <p className="footer-address">
                  Trụ sở chính: 18 Đường Phạm Hùng, Phường Mỹ Đình 2, Quận Nam Từ Liêm, Hà Nội
                </p>
              </div>
            </div>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span>📧</span>
                <div>
                  <p className="footer-contact-label">Email hỗ trợ</p>
                  <p className="footer-contact-value">vr-dk@vr.org.vn</p>
                </div>
              </div>
              <div className="footer-contact-item">
                <span>📞</span>
                <div>
                  <p className="footer-contact-label">Điện thoại hỗ trợ</p>
                  <p className="footer-contact-value">+84.24.37684714</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chuyên mục */}
          <div className="footer-column">
            <h4 className="footer-column-title">Chuyên mục</h4>
            <ul className="footer-links">
              <li><a href="#">Quản lý phương tiện</a></li>
              <li><a href="#">Quản lý lịch hẹn</a></li>
            </ul>
          </div>

          {/* Liên kết */}
          <div className="footer-column">
            <h4 className="footer-column-title">Liên kết</h4>
            <ul className="footer-links">
              <li><a href="#">Điều khoản dịch vụ</a></li>
              <li><a href="#">Tin tức từ Cục đăng kiểm</a></li>
              <li><a href="#">Gửi đề xuất kiến nghị</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Bản quyền thuộc về Cục Đăng kiểm Việt Nam</p>
        </div>
      </div>
    </footer>
  )
}
