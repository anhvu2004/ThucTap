"use client"

import { Link } from "react-router-dom"
import thoisu1 from "../img/thoisu1.jpg"
import thoisu2 from "../img/thoisu2.jpg"
import thoisu3 from "../img/thoisu3.jpg"
import thoisu4 from "../img/thoisu4.jpg"
import tracuuthongtin from "../img/tracuuthongtin.png"
import "../styles/news.css"

const NEWS_ITEMS = [
  {
    id: 1,
    title: "Đăng ký trực tuyến đạt 6 tháng đầu năm, triển khai nhiệm vụ trọng tâm",
    description:
      "Đối với chủ phương tiện đã đăng ký sử dụng ứng dụng đặt lịch hẹn đăng kiểm trực tuyến của Cục Đăng kiểm VN, có thể tra cứu phạt nguội ngay trên ứng dụng.",
    date: "22 Tháng 6, 2024",
  image: thoisu1,
    href: "#",
  },
  {
    id: 2,
    title: "Thông tư số 16 gỡ vướng đăng kiểm phương tiện thủy nội địa",
    description:
      "Văn bản hướng dẫn mới giúp rút ngắn thời gian xử lý hồ sơ và tạo thuận lợi cho chủ phương tiện khi đặt lịch kiểm định định kỳ.",
    date: "22 Tháng 6, 2024",
  image: thoisu2,
    href: "#",
  },
  {
    id: 3,
    title: "Nghị định 30: Huy động tối đa nguồn lực đáp ứng nhu cầu kiểm định xe cơ giới",
    description:
      "Chính sách mới tăng cường phối hợp giữa các đơn vị đăng kiểm và địa phương nhằm đáp ứng nhu cầu kiểm định cao điểm.",
    date: "22 Tháng 6, 2024",
  image: thoisu3,
    href: "#",
  },
  {
    id: 4,
    title: "Cục ĐKVN: Sơ kết công tác 6 tháng, triển khai nhiệm vụ cuối năm",
    description:
      "Báo cáo nhấn mạnh việc tiếp tục mở rộng các trung tâm đăng kiểm và nâng cấp hạ tầng số phục vụ người dân.",
    date: "22 Tháng 6, 2024",
  image: thoisu4,
    href: "#",
  },
  {
    id: 5,
    title: "Ứng dụng đặt lịch đăng kiểm trực tuyến tiếp tục được nâng cấp",
    description:
      "Phiên bản mới bổ sung thông báo theo dõi hồ sơ, hỗ trợ đặt lịch liên tỉnh và tích hợp tra cứu giấy tờ xe.",
    date: "22 Tháng 6, 2024",
  image: tracuuthongtin,
    href: "#",
  },
]

export default function NewsPage() {
  return (
    <div className="news-page">
      <div className="news-wrapper">
        <h1 className="news-title">Thông tin từ Cục đăng kiểm</h1>

        <div className="news-list">
          {NEWS_ITEMS.map((item) => (
            <article key={item.id} className="news-detail-card">
              <div className="news-detail-card-image-wrapper">
                <img src={item.image} alt={item.title} className="news-detail-card-image" />
              </div>
              <div className="news-detail-card-body">
                <h2 className="news-detail-card-title">{item.title}</h2>
                <p className="news-detail-card-description">{item.description}</p>
                <div className="news-detail-card-footer">
                  <time className="news-detail-card-date">{item.date}</time>
                  <Link className="news-detail-card-link" to={`/news/${item.id}`}>
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="news-more">
          <a className="news-more-link" href="#">
            Xem thêm thông tin
          </a>
        </div>
      </div>
    </div>
  )
}
