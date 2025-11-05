import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock, X } from "lucide-react"
import "../styles/dateTimeModal.css"

export default function DateTimeModal({ isOpen, onClose, onConfirm }) {
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("")
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4)) // May 2026

  const handleConfirm = () => {
    if (selectedDate && selectedTimeSlot) {
      const dateStr = formatDate(selectedDate)
      onConfirm(dateStr, selectedTimeSlot)
      onClose()
    }
  }

  const formatDate = (date) => {
    const days = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy']
    const dayName = days[date.getDay()]
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    return `${dayName} ngày ${day}/${month}/${year}`
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    
    // Get day of week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    let startingDayOfWeek = firstDay.getDay()
    // Convert to Monday-based (0 = Monday, 1 = Tuesday, ..., 6 = Sunday)
    startingDayOfWeek = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1
    
    const days = []
    // Add empty slots for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    // Add all days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    return days
  }

  const getDayStatus = (date) => {
    if (!date) return null
    const day = date.getDate()
    // Mock availability data - based on May 2026
    if ([9, 10, 11, 12, 13, 19].includes(day)) return 'full'
    if ([8, 15, 16, 17, 18].includes(day)) return 'available'
    return 'normal'
  }

  const getAvailabilityText = (day) => {
    if (day === 8) return '1/15'
    if (day === 15) return '4/15'
    if (day === 16) return '4/15'
    if (day === 17) return '4/15'
    if (day === 18) return '2/15'
    return ''
  }

  const timeSlots = [
    { id: '1', time: '07:30 - 09:30', available: 5, total: 8, status: 'available' },
    { id: '2', time: '09:30 - 11:30', available: 6, total: 8, status: 'full' },
    { id: '3', time: '13:00 - 15:00', available: 5, total: 8, status: 'available' },
    { id: '4', time: '15:00 - 17:00', available: 5, total: 8, status: 'available' }
  ]

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content date-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Thời gian đăng kiểm</h3>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Calendar Section */}
          <div className="calendar-section">
            <h4 className="section-subtitle">Ngày đăng kiểm</h4>
            
            <div className="calendar-header">
              <button 
                className="calendar-nav"
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
              >
                <ChevronLeft size={20} />
              </button>
              <span className="calendar-month">
                Tháng {currentMonth.getMonth() + 1}, {currentMonth.getFullYear()}
              </span>
              <button 
                className="calendar-nav"
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="calendar-grid">
              <div className="calendar-weekdays">
                <div className="weekday">Thứ hai</div>
                <div className="weekday">Thứ ba</div>
                <div className="weekday">Thứ tư</div>
                <div className="weekday">Thứ năm</div>
                <div className="weekday">Thứ sáu</div>
                <div className="weekday">Thứ bảy</div>
                <div className="weekday">Chủ nhật</div>
              </div>
              <div className="calendar-days">
                {getDaysInMonth(currentMonth).map((date, index) => {
                  const status = getDayStatus(date)
                  const isSelected = selectedDate && date && 
                    selectedDate.toDateString() === date.toDateString()
                  
                  return (
                    <div key={index} className="calendar-day-wrapper">
                      {date ? (
                        <button
                          type="button"
                          className={`calendar-day ${status} ${isSelected ? 'selected' : ''}`}
                          onClick={() => setSelectedDate(date)}
                          disabled={status === 'full'}
                        >
                          <span className="day-number">{date.getDate()}</span>
                          {status === 'full' && <span className="day-status full-text">ĐẦY</span>}
                          {status === 'available' && (
                            <span className="day-status available-text">
                              {getAvailabilityText(date.getDate())}
                            </span>
                          )}
                        </button>
                      ) : (
                        <div className="calendar-day empty"></div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Time Slots Section */}
          <div className="timeslots-section">
            <h4 className="section-subtitle">Khung giờ</h4>
            
            <div className="timeslots-grid">
              {timeSlots.map(slot => (
                <button
                  key={slot.id}
                  type="button"
                  className={`timeslot-card ${slot.status} ${selectedTimeSlot === slot.time ? 'selected' : ''}`}
                  onClick={() => slot.status === 'available' && setSelectedTimeSlot(slot.time)}
                  disabled={slot.status === 'full'}
                >
                  <Clock size={16} className="timeslot-icon" />
                  <span className="timeslot-time">{slot.time}</span>
                  <span className={`timeslot-badge ${slot.status}`}>
                    ĐÃ ĐĂNG KÝ: {slot.available}/{slot.total}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            type="button"
            className="btn-modal-confirm" 
            onClick={handleConfirm}
            disabled={!selectedDate || !selectedTimeSlot}
          >
            Đặt lịch đăng kiểm
          </button>
        </div>
      </div>
    </div>
  )
}
