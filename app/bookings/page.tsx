"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Clock, Trash2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import UserHeader from "@/components/user-header"

interface Booking {
  id: string
  groundName: string
  groundImage: string
  date: string
  time: string
  duration: number
  status: "upcoming" | "past" | "cancelled"
  price: number
}

const MOCK_BOOKINGS: Booking[] = [
  {
    id: "1",
    groundName: "Central Football Ground",
    groundImage: "/football-field.png",
    date: "2024-12-20",
    time: "18:00",
    duration: 2,
    status: "upcoming",
    price: 1000,
  },
  {
    id: "2",
    groundName: "North Ground - Turf",
    groundImage: "/turf-ground.jpg",
    date: "2024-12-15",
    time: "10:00",
    duration: 1,
    status: "past",
    price: 400,
  },
]

export default function BookingsPage() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS)
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }
    setIsAuthenticated(true)
  }, [router])

  const handleCancelBooking = async (bookingId: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      try {
        const response = await fetch(`/api/bookings/${bookingId}/cancel`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })

        if (!response.ok) throw new Error("Cancel failed")

        setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b)))
      } catch (error) {
        alert("Failed to cancel booking")
      }
    }
  }

  const filteredBookings = bookings.filter((b) => b.status === activeTab)

  if (!isAuthenticated) {
    return <div className="pt-20">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-secondary">
      <UserHeader />

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/search" className="flex items-center gap-2 text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Search
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-8">My Bookings</h1>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-accent/20">
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`pb-3 font-semibold transition ${
                activeTab === "upcoming"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Upcoming ({bookings.filter((b) => b.status === "upcoming").length})
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`pb-3 font-semibold transition ${
                activeTab === "past"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Past ({bookings.filter((b) => b.status === "past").length})
            </button>
          </div>

          {/* Bookings List */}
          <div className="space-y-4">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-xl p-6 flex flex-col sm:flex-row gap-6 hover:shadow-lg transition"
                >
                  <img
                    src={booking.groundImage || "/placeholder.svg"}
                    alt={booking.groundName}
                    className="w-full sm:w-32 h-32 object-cover rounded-lg flex-shrink-0"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{booking.groundName}</h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          {new Date(booking.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{booking.time}</span>
                      </div>
                      <div className="text-lg font-semibold text-primary">₹{booking.price}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === "upcoming" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {booking.status === "upcoming" ? "Confirmed" : "Completed"}
                      </span>
                    </div>
                  </div>

                  {booking.status === "upcoming" && (
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="self-end p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                      title="Cancel booking"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-xl">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-6">No {activeTab} bookings</p>
                <Link
                  href="/search"
                  className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
                >
                  Browse Grounds
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
