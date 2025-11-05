"use client"

import "../styles/filter-sidebar.css"

export default function FilterSidebar({ searchTerm, setSearchTerm, selectedLocation, setSelectedLocation }) {
  return (
    <div className="filter-sidebar">
      <div className="filter-card">
        {/* Search Input */}
        <div className="filter-group">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Tên trung tâm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>
        </div>

        {/* Location Filter */}
        <div className="filter-group">
          <label className="filter-label">Khu vực</label>
          <div className="select-wrapper">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="filter-select location-select"
            >
              <option>Hà Nội</option>
              <option>TP. Hồ Chí Minh</option>
              <option>Đà Nẵng</option>
              <option>Hải Phòng</option>
            </select>
            <svg className="select-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>

        {/* Size Filter */}
        <div className="filter-group">
          <label className="filter-label">Loại phương tiện</label>
          <div className="select-wrapper">
            <select className="filter-select">
              <option>Tất cả loại phương tiện</option>
              <option>Xe máy</option>
              <option>Ô tô</option>
              <option>Xe tải</option>
            </select>
            <svg className="select-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
