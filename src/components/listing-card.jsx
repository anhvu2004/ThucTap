"use client"

import { useNavigate } from "react-router-dom"
import "../styles/listing-card.css"

const acceptingStatus = "đang tiếp nhận đăng ký"

export default function ListingCard({ listing, isSelected, onSelect }) {
  const navigate = useNavigate()
  const statusClass = listing.statusType === "active" ? "status-active" : "status-paused"
  const normalizedStatus = listing.status.trim().toLowerCase()
  const isAccepting = normalizedStatus === acceptingStatus || listing.statusType === "active"
  const showBookButton = isSelected && isAccepting
  const showPausedMessage = isSelected && !isAccepting

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onSelect?.()
    }
  }

  const handleClick = () => {
    onSelect?.()
  }

  return (
    <div
      className={`listing-card ${isSelected ? "selected" : ""}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
    >
      <div className="listing-content">
        <div className="listing-main">
          {/* Header */}
          <div className="listing-header">
            <h3 className="listing-name">{listing.name}</h3>
            {listing.featured && <span className="featured-badge">Nổi bật</span>}
          </div>

          {/* Rating */}
          <div className="listing-rating">
            <div className="rating-stars">
              <svg className="star-icon" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 10.26 24 10.35 17.77 16.01 19.91 24.59 12 18.93 4.09 24.59 6.23 16.01 0 10.35 8.91 10.26"></polygon>
              </svg>
              <span className="rating-value">{listing.rating}</span>
            </div>
            <span className="rating-reviews">({listing.reviews} đánh giá)</span>
          </div>

          {/* Location */}
          <div className="listing-info">
            <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span className="info-text">{listing.location}</span>
          </div>

          {/* Phone */}
          <div className="listing-info">
            <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span className="info-text">{listing.phone}</span>
          </div>

          {/* Status */}
          <p className={`listing-status ${statusClass}`}>{listing.status}</p>

          {showPausedMessage && (
            <p className="listing-action-message">Trung tâm đang tạm ngưng nhận lịch, vui lòng quay lại sau</p>
          )}
        </div>

        {showBookButton && (
          <div className="listing-action">
            <button
              type="button"
              className="book-button"
              onClick={(event) => {
                event.stopPropagation()
                navigate('/inspections/booking')
              }}
            >
              Đặt lịch
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
