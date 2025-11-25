"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { MapPin, Star, ArrowLeft, AlertCircle } from "lucide-react"
import AvailabilityCalendar from "@/components/availability-calendar"
import UserHeader from "@/components/user-header"
import Link from "next/link"

interface GroundDetail {
  id: string
  name: string
  college: string
  location: string
  images: string[]
  description: string
  rules: string[]
  rating: number
  reviews: number
  amenities: string[]
  capacity: number
}

const MOCK_GROUND: GroundDetail = {
  id: "1",
  name: "Central Football Ground",
  college: "Tech University",
  location: "Downtown Campus",
  images: ["/professional-football-field.jpg", "/football-ground-aerial-view.jpg", "/night-floodlights-stadium.jpg"],
  description:
    "Professional 11-a-side football ground with premium facilities. Perfect for tournaments, practice sessions, and matches. Features professional-grade turf, ample parking, and modern amenities.",
  rules: [
    "No smoking on ground",
    "Proper sports shoes required",
    "Maximum 22 players allowed",
    "Booking time: 30 minutes before - ensure arrival",
    "Equipment must be returned in good condition",
    "No external equipment allowed without permission",
  ],
  rating: 4.8,
  reviews: 124,
  amenities: ["Floodlights", "Parking", "Washrooms", "Equipment Rental", "Spectator Seating", "First Aid"],
  capacity: 22,
}

export default function GroundDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [ground] = useState<GroundDetail>(MOCK_GROUND)
  const [mainImage, setMainImage] = useState(0)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string>("")

  const availableTimes = ["06:00", "07:00", "08:00", "09:00", "17:00", "18:00", "19:00", "20:00"]

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select date and time")
      return
    }

    const bookingData = {
      groundId: ground.id,
      date: selectedDate.toISOString(),
      time: selectedTime,
    }

    localStorage.setItem("bookingData", JSON.stringify(bookingData))
    router.push("/booking-confirmation")
  }

  const isAuthenticated = typeof window !== "undefined" && !!localStorage.getItem("token")

  return (
    <div className="min-h-screen bg-secondary">
      <UserHeader />

      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* Back Button */}
          <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Gallery */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <img
                  src={ground.images[mainImage] || "/placeholder.svg"}
                  alt={ground.name}
                  className="w-full h-96 object-cover rounded-xl"
                />
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {ground.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(idx)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                      mainImage === idx ? "border-primary" : "border-accent/20"
                    }`}
                  >
                    <img
                      src={img || "/placeholder.svg"}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Ground Info */}
              <div className="bg-white rounded-xl p-6 mt-6">
                <h1 className="text-3xl font-bold text-foreground mb-2">{ground.name}</h1>
                <div className="flex items-center gap-4 mb-6 flex-wrap">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {ground.college} • {ground.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-semibold text-foreground">{ground.rating}</span>
                    <span className="text-muted-foreground">({ground.reviews} reviews)</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3">About</h3>
                  <p className="text-muted-foreground leading-relaxed">{ground.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {ground.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3">Rules</h3>
                  <ul className="space-y-2">
                    {ground.rules.map((rule, idx) => (
                      <li key={idx} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary">•</span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-foreground mb-6">Book This Ground</h3>

                <AvailabilityCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />

                {selectedDate && (
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-foreground mb-3">Select Time</label>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {availableTimes.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 rounded-lg border-2 transition font-medium ${
                            selectedTime === time
                              ? "border-primary bg-primary text-white"
                              : "border-accent/20 text-foreground hover:border-primary"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!isAuthenticated && (
                  <div className="mb-6 p-3 bg-blue-100 border border-blue-200 rounded-lg flex gap-2 text-sm text-blue-700">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <div>
                      Please{" "}
                      <Link href="/login" className="font-semibold underline">
                        sign in
                      </Link>{" "}
                      to book
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  disabled={!isAuthenticated || !selectedDate || !selectedTime}
                  className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
