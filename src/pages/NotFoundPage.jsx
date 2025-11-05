import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404 - Không tìm thấy trang</h1>
      <Link to="/">Quay về trang chủ</Link>
    </div>
  )
}

export default NotFoundPage
