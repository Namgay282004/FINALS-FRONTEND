"use client"

import { Filter } from "lucide-react"

interface FilterPanelProps {
  filters: {
    amenities: string[]
    rating: number
    available: boolean
  }
  setFilters: (filters: any) => void
  className?: string
}

const AMENITIES = ["Floodlights", "Parking", "Washrooms", "Equipment Rental", "Spectator Seating", "First Aid"]

export default function FilterPanel({ filters, setFilters, className = "" }: FilterPanelProps) {
  return (
    <div className={`bg-white rounded-xl p-6 h-fit ${className}`}>
      <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
        <Filter className="w-5 h-5" />
        Filters
      </h3>

      {/* Rating */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">Minimum Rating</label>
        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 0].map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={filters.rating === rating}
                onChange={() => setFilters({ ...filters, rating })}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">{rating > 0 ? `${rating}+ stars` : "Any rating"}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">Amenities</label>
        <div className="space-y-2">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={(e) => {
                  const updated = e.target.checked
                    ? [...filters.amenities, amenity]
                    : filters.amenities.filter((a) => a !== amenity)
                  setFilters({ ...filters, amenities: updated })
                }}
                className="w-4 h-4"
              />
              <span className="text-sm text-foreground">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.available}
            onChange={(e) => setFilters({ ...filters, available: e.target.checked })}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-foreground">Available Today</span>
        </label>
      </div>
    </div>
  )
}
