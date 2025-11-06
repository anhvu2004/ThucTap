"use client"

import { useParams, useNavigate } from "react-router-dom"
import { CircleArrowRight } from "lucide-react"
import "../styles/detailedInformation.css"
import thoisu1 from "../img/thoisu1.jpg"
import thoisu2 from "../img/thoisu2.jpg"
import thoisu3 from "../img/thoisu3.jpg"
import thoisu4 from "../img/thoisu4.jpg"
import tracuuthongtin from "../img/tracuuthongtin.png"

const NEWS_DATA = {
  1: {
    id: 1,
    title: "Đăng ký trực tuyến đạt 6 tháng đầu năm, triển khai nhiệm vụ trọng tâm",
    category: "Đường sông - Đường biển",
    date: "16/02/2024",
    author: "Administrator",
    image: thoisu1,
    content: `
      <p>Ngày 04/02/2024, Đại diện Cảng vụ ĐTND số 2 tham gia Hội nghị truyền truyền Luật giao thông đường thủy nội địa và phát trờ rôi tuyên truyền "Chấp hành nghiêm luật giao thông đường thủy nội địa, mắc áo phao hoặc cám dụng cứ nôi, cứu sinh khi di triến phương tiên thủy nội địa".</p>
      
      <p>Tham dự Hội nghị có Trạm Cảnh sát đường thủy Cát Lái, Đại diện Cảng vụ ĐTND số 2, Công an phường Thạnh Mỹ Lợi, Đoàn Thanh niên phường Thạnh Mỹ Lợi và Lực lượng TNXP bến phà Cát Lái cùng các chủ phương tiên vận tải hành khách, vận tải thủy, thuyền viên tham gia hoạt động giao thông đường thủy.</p>

      <p>Đối với chủ phương tiện đã đăng ký sử dụng ứng dụng đặt lịch hẹn đăng kiểm trực tuyến của Cục Đăng kiểm VN (app TTDK), có thể tra cứu phạt nguội ngay trên ứng dụng này.</p>

      <p>Việc tuyên truyền nhằm nâng cao ý thức chấp hành pháp luật của người tham gia giao thông đường thủy nội địa, góp phần giảm thiểu tai nạn giao thông đường thủy.</p>
    `
  },
  2: {
    id: 2,
    title: "Thông tư số 16 gỡ vướng đăng kiểm phương tiện thủy nội địa",
    category: "Đường bộ - Đường sắt",
    date: "20/06/2024",
    author: "Administrator",
    image: thoisu2,
    content: `
      <p>Văn bản hướng dẫn mới giúp rút ngắn thời gian xử lý hồ sơ và tạo thuận lợi cho chủ phương tiện khi đăng kiểm phương tiện thủy nội địa.</p>
      
      <p>Thông tư số 16 được ban hành nhằm giải quyết những vướng mắc trong quá trình đăng kiểm, đặc biệt là các quy định về thủ tục hành chính và thời gian xử lý hồ sơ.</p>

      <p>Các quy định mới giúp đơn giản hóa quy trình, giảm thiểu thời gian chờ đợi và nâng cao chất lượng dịch vụ đăng kiểm cho người dân.</p>
    `
  },
  3: {
    id: 3,
    title: "Nghị định 30: Huy động tối đa nguồn lực đáp ứng nhu cầu kiểm định xe cơ giới",
    category: "Tin quốc tế",
    date: "19/06/2024",
    author: "Administrator",
    image: thoisu3,
    content: `
      <p>Chính sách mới tăng cường phối hợp giữa các đơn vị đăng kiểm và địa phương nhằm đáp ứng nhu cầu kiểm định cao điểm.</p>
      
      <p>Nghị định 30 quy định rõ trách nhiệm của các cơ quan quản lý nhà nước và đơn vị đăng kiểm trong việc đảm bảo đủ năng lực phục vụ người dân.</p>

      <p>Các trung tâm đăng kiểm sẽ được đầu tư nâng cấp trang thiết bị, tăng cường nhân lực để đáp ứng nhu cầu ngày càng cao của xã hội.</p>
    `
  },
  4: {
    id: 4,
    title: "Cục ĐKVN: Sơ kết công tác 6 tháng, triển khai nhiệm vụ cuối năm",
    category: "Tin tức chung",
    date: "22/06/2024",
    author: "Administrator",
    image: thoisu4,
    content: `
      <p>Báo cáo nhấn mạnh việc tiếp tục mở rộng các trung tâm đăng kiểm và nâng cấp hạ tầng số phục vụ người dân.</p>
      
      <p>Trong 6 tháng đầu năm, Cục Đăng kiểm Việt Nam đã hoàn thành vượt mức nhiều chỉ tiêu được giao, đặc biệt là việc triển khai ứng dụng đặt lịch trực tuyến.</p>

      <p>Nhiệm vụ trọng tâm cuối năm tập trung vào việc nâng cao chất lượng dịch vụ, rút ngắn thời gian chờ đợi và tăng cường ứng dụng công nghệ thông tin.</p>
    `
  },
  5: {
    id: 5,
    title: "Ứng dụng đặt lịch đăng kiểm trực tuyến tiếp tục được nâng cấp",
    category: "Tin tức chung",
    date: "22/06/2024",
    author: "Administrator",
  image: tracuuthongtin,
    content: `
      <p>Phiên bản mới bổ sung thông báo theo dõi hồ sơ, hỗ trợ đặt lịch liên tỉnh và tích hợp tra cứu giấy tờ xe.</p>
      
      <p>Ứng dụng đã được cải tiến giao diện, tăng tốc độ xử lý và bổ sung nhiều tính năng tiện ích cho người dùng.</p>
    `
  }
}

const RELATED_NEWS = [
  {
    id: 1,
    title: "Tiếp tục chấn chỉnh hoạt động đăng kiểm xe cơ giới, sớm giải...",
    date: "14 Tháng 6, 2024",
    image: thoisu1
  },
  {
    id: 2,
    title: "Quy định mới về đăng kiểm viên và nhân viên nghiệp vụ đăng kiểm",
    date: "12 Tháng 6, 2024",
    image: thoisu2
  },
  {
    id: 3,
    title: "Khai mạc triển lãm về hàng hải, đóng tàu Việt Nam",
    date: "11 Tháng 6, 2024",
    image: thoisu3
  },
  {
    id: 4,
    title: "Dự dự phát triển logistics và chiếc 'chia khóa' trong tay doanh nghiệp",
    date: "10 Tháng 6, 2024",
    image: thoisu4
  }
]

export default function DetailedInformation() {
  const { id } = useParams()
  const navigate = useNavigate()
  const newsId = parseInt(id) || 1
  const article = NEWS_DATA[newsId] || NEWS_DATA[1]

  return (
    <div className="detail-page">
      <div className="detail-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a href="/" className="breadcrumb-link">Trang chủ</a>
          <span className="breadcrumb-separator">›</span>
          <a href="/news" className="breadcrumb-link">Tin tức</a>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{article.title}</span>
        </nav>

        <div className="detail-layout">
          {/* Main Content */}
          <article className="detail-main">
            <h1 className="detail-title">{article.title}</h1>

            <div className="detail-meta">
              <div className="detail-author">
                <div className="author-avatar">A</div>
                <div>
                  <span className="author-name">{article.author}</span>
                  <span className="author-category">{article.category}</span>
                </div>
              </div>
              <span className="detail-date">- {article.date}</span>
            </div>

            <div className="detail-image-wrapper">
              <img src={article.image} alt={article.title} className="detail-image" />
            </div>

            <div 
              className="detail-content"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>

          {/* Sidebar */}
          <aside className="detail-sidebar">
            <h3 className="sidebar-title">Danh mục tin tức</h3>
            <ul className="sidebar-menu">
              <li className="sidebar-menu-item">
                <CircleArrowRight size={20} color="#1e29c8" />
                <span>Tin tức chung</span>
              </li>
              <li className="sidebar-menu-item">
                <CircleArrowRight size={20} color="#1e29c8" />
                <span>Đường bộ - Đường sắt</span>
              </li>
              <li className="sidebar-menu-item active">
                <CircleArrowRight size={20} color="#1e29c8" />
                <span>Đường sông - Đường biển</span>
              </li>
              <li className="sidebar-menu-item">
                <CircleArrowRight size={20} color="#1e29c8" />
                <span>Tin quốc tế</span>
              </li>
            </ul>

            <h3 className="sidebar-title" style={{ marginTop: '2rem' }}>Các bài viết liên quan</h3>
            <div className="related-news">
              {RELATED_NEWS.map((item) => (
                <div key={item.id} className="related-item" onClick={() => navigate(`/news/${item.id}`)}>
                  <img src={item.image} alt={item.title} className="related-image" />
                  <div className="related-content">
                    <h4 className="related-title">{item.title}</h4>
                    <p className="related-date">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
