"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { MapPin, Filter, X } from "lucide-react"
import GroundCard from "@/components/ground-card"
import FilterPanel from "@/components/filter-panel"
import UserHeader from "@/components/user-header"

interface Ground {
  id: string
  name: string
  college: string
  location: string
  image: string
  description: string
  rating: number
  reviews: number
  pricePerHour: number
  amenities: string[]
  available: boolean
}

const MOCK_GROUNDS: Ground[] = [
  {
    id: "1",
    name: "Central Football Ground",
    college: "Tech University",
    location: "Downtown Campus",
    image: "/football-field.png",
    description: "Professional 11-a-side football ground with floodlights",
    rating: 4.8,
    reviews: 124,
    pricePerHour: 500,
    amenities: ["Floodlights", "Parking", "Washrooms", "Equipment Rental"],
    available: true,
  },
  {
    id: "2",
    name: "North Ground - Turf",
    college: "State College",
    location: "North Wing",
    image: "/grass-field-sports.jpg",
    description: "Premium turf ground perfect for practice and tournaments",
    rating: 4.6,
    reviews: 89,
    pricePerHour: 400,
    amenities: ["Parking", "Washrooms", "Spectator Seating"],
    available: true,
  },
  {
    id: "3",
    name: "South Mini Ground",
    college: "Arts Institute",
    location: "South Campus",
    image: "/mini-football-ground.jpg",
    description: "5-a-side ground ideal for casual matches",
    rating: 4.4,
    reviews: 56,
    pricePerHour: 250,
    amenities: ["Parking", "Washrooms"],
    available: false,
  },
]

export default function SearchPage() {
  const [grounds, setGrounds] = useState<Ground[]>(MOCK_GROUNDS)
  const [filteredGrounds, setFilteredGrounds] = useState<Ground[]>(MOCK_GROUNDS)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    priceMax: 1000,
    amenities: [] as string[],
    rating: 0,
    available: false,
  })

  useEffect(() => {
    let result = grounds

    if (filters.priceMax > 0) {
      result = result.filter((g) => g.pricePerHour <= filters.priceMax)
    }

    if (filters.amenities.length > 0) {
      result = result.filter((g) => filters.amenities.every((a) => g.amenities.includes(a)))
    }

    if (filters.rating > 0) {
      result = result.filter((g) => g.rating >= filters.rating)
    }

    if (filters.available) {
      result = result.filter((g) => g.available)
    }

    setFilteredGrounds(result)
  }, [filters, grounds])

  return (
    <div className="min-h-screen bg-secondary">
      <UserHeader />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Browse Grounds</h1>
            <p className="text-muted-foreground">{filteredGrounds.length} grounds available</p>
          </div>

          <div className="flex gap-6">
            {/* Filter Button (Mobile) */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
              >
                <Filter className="w-4 h-4" />
                Filters {showFilters && <X className="w-4 h-4" />}
              </button>
            </div>

            {/* Sidebar Filters */}
            {showFilters && <FilterPanel filters={filters} setFilters={setFilters} className="w-full lg:w-80" />}

            {/* Desktop Filters */}
            <div className="hidden lg:block lg:w-80">
              <FilterPanel filters={filters} setFilters={setFilters} />
            </div>

            {/* Grounds Grid */}
            <div className="flex-1">
              {filteredGrounds.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredGrounds.map((ground) => (
                    <Link key={ground.id} href={`/grounds/${ground.id}`}>
                      <GroundCard ground={ground} />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No grounds found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your filters</p>
                  <button
                    onClick={() =>
                      setFilters({
                        priceMax: 1000,
                        amenities: [],
                        rating: 0,
                        available: false,
                      })
                    }
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
