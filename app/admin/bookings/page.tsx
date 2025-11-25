"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface AdminBooking {
  id: string
  userName: string
  userEmail: string
  groundName: string
  date: string
  time: string
  duration: number
  status: "confirmed" | "canceled" | "completed"
}

const MOCK_BOOKINGS: AdminBooking[] = [
  {
    id: "1",
    userName: "John Doe",
    userEmail: "john@example.com",
    groundName: "Central Football Ground",
    date: "2024-12-20",
    time: "18:00",
    duration: 2,
    status: "confirmed",
  },
  {
    id: "2",
    userName: "Jane Smith",
    userEmail: "jane@example.com",
    groundName: "North Ground - Turf",
    date: "2024-12-22",
    time: "10:00",
    duration: 1,
    status: "confirmed",
  },
]

export default function AdminBookingsPage() {
  const router = useRouter()
  const [bookings, setBookings] = useState<AdminBooking[]>(MOCK_BOOKINGS)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }
    setIsAuthenticated(true)
  }, [router])

  const handleCancelBooking = (id: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      setBookings(bookings.map((b) => (b.id === id ? { ...b, status: "canceled" } : b)))
    }
  }

  if (!isAuthenticated) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/admin/dashboard" className="text-primary hover:underline text-sm mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-foreground">Booking Management</h1>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent/20 bg-secondary">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Ground</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Time</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Duration</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-accent/20 hover:bg-secondary/50 transition">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-foreground">{booking.userName}</p>
                      <p className="text-sm text-muted-foreground">{booking.userEmail}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-foreground">{booking.groundName}</td>
                  <td className="px-6 py-4 text-foreground">
                    {new Date(booking.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4 text-foreground">{booking.time}</td>
                  <td className="px-6 py-4 text-foreground">{booking.duration} hrs</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {booking.status === "confirmed" && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
                        title="Cancel booking"
                      >
                        ❌
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
