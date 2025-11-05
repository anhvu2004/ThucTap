"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import ListingCard from "../components/listing-card"
import FilterSidebar from "../components/filter-sidebar"
import "../styles/ListCenters.css"

const LISTINGS = [
  {
    id: 1,
    name: "TTDK XCG 2906V",
    rating: 4.5,
    reviews: 14,
    location: "Phân Trương Tuế, Xã Đại Thành, TP Hà Nội",
    area: "Hà Nội",
    phone: "02436872319",
    status: "Đang tiếp nhận đăng ký",
    statusType: "active",
    featured: true,
  },
  {
    id: 2,
    name: "TTDK XCG 2905V",
    rating: 5,
    reviews: 15,
    location: "49 Đức Giang, Phương Việt Hùng, TP. Hà Nội",
    area: "Hà Nội",
    phone: "02436872319",
    status: "Tạm ngưng nhận lịch",
    statusType: "paused",
  },
  {
    id: 3,
    name: "TTDK XCG 2904V",
    rating: 5,
    reviews: 15,
    location: "123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    area: "TP. Hồ Chí Minh",
    phone: "02836872319",
    status: "Đang tiếp nhận đăng ký",
    statusType: "active",
  },
  {
    id: 4,
    name: "TTDK XCG 2903V",
    rating: 4.8,
    reviews: 20,
    location: "456 Lê Duẩn, Quận Hải Châu, TP. Đà Nẵng",
    area: "Đà Nẵng",
    phone: "02366872319",
    status: "Đang tiếp nhận đăng ký",
    statusType: "active",
  },
  {
    id: 5,
    name: "TTDK XCG 2902V",
    rating: 4.7,
    reviews: 18,
    location: "789 Lạch Tray, Quận Ngô Quyền, TP. Hải Phòng",
    area: "Hải Phòng",
    phone: "02256872319",
    status: "Đang tiếp nhận đăng ký",
    statusType: "active",
  },
  {
    id: 6,
    name: "TTDK XCG 2901V",
    rating: 4.6,
    reviews: 12,
    location: "321 Pasteur, Quận 3, TP. Hồ Chí Minh",
    area: "TP. Hồ Chí Minh",
    phone: "02836872320",
    status: "Đang tiếp nhận đăng ký",
    statusType: "active",
  },
]

export default function Home() {
  const [searchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("Hà Nội")
  const [selectedListingId, setSelectedListingId] = useState(() => LISTINGS[0]?.id ?? null)

  const listings = LISTINGS

  useEffect(() => {
    const area = searchParams.get("area")
    if (area) {
      setSelectedLocation(area)
    }
  }, [searchParams])

  const filteredListings = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    
    console.log('Filtering with:', { selectedLocation, term })

    return listings.filter((listing) => {
      const matchesTerm = term ? listing.name.toLowerCase().includes(term) : true
      const matchesArea = selectedLocation ? listing.area === selectedLocation : true
      
      console.log('Listing:', listing.name, 'Area:', listing.area, 'Matches:', matchesArea)
      
      return matchesTerm && matchesArea
    })
  }, [listings, searchTerm, selectedLocation])

  useEffect(() => {
    if (filteredListings.length === 0) {
      setSelectedListingId(null)
      return
    }

    const stillVisible = filteredListings.some((listing) => listing.id === selectedListingId)
    if (!stillVisible) {
      setSelectedListingId(filteredListings[0].id)
    }
  }, [filteredListings, selectedListingId])

  return (
    <div className="page-container">
      <div className="page-wrapper">
        <h1 className="page-title">Danh sách Trung tâm đăng kiếm đăng hoạt động</h1>

        <div className="content-layout">
          <FilterSidebar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
          />

          <div className="listings-container">
            <div className="listings-list">
              {filteredListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  isSelected={listing.id === selectedListingId}
                  onSelect={() => setSelectedListingId(listing.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
