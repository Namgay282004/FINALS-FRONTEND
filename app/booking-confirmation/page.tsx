"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Calendar, Clock, MapPin, ArrowRight } from "lucide-react"
import UserHeader from "@/components/user-header"

interface BookingData {
  groundId: string
  date: string
  time: string
}

export default function BookingConfirmationPage() {
  const router = useRouter()
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    const data = localStorage.getItem("bookingData")
    if (data) {
      setBookingData(JSON.parse(data))
    }
    setLoading(false)
  }, [])

  const handleConfirmBooking = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/bookings/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(bookingData),
      })

      if (!response.ok) throw new Error("Booking failed")

      setConfirmed(true)
      localStorage.removeItem("bookingData")
      setTimeout(() => router.push("/bookings"), 2000)
    } catch (error) {
      alert("Failed to confirm booking")
    } finally {
      setLoading(false)
    }
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <p className="text-muted-foreground">Loading booking details...</p>
      </div>
    )
  }

  const bookingDate = new Date(bookingData.date)

  return (
    <div className="min-h-screen bg-secondary">
      <UserHeader />

      <div className="pt-20 pb-12">
        <div className="max-w-2xl mx-auto px-4">
          {!confirmed ? (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h1 className="text-3xl font-bold text-foreground mb-8">Review Your Booking</h1>

              <div className="space-y-4 mb-8 p-6 bg-secondary rounded-xl">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-semibold text-foreground">
                      {bookingDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-semibold text-foreground">
                      {bookingData.time} - {String(Number.parseInt(bookingData.time) + 1).padStart(2, "0")}:00
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Ground</p>
                    <p className="font-semibold text-foreground">Central Football Ground</p>
                  </div>
                </div>
              </div>

              <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-900">
                  <span className="font-semibold">Note:</span> A confirmation email will be sent to your registered
                  email address with details and cancellation instructions.
                </p>
              </div>

              <button
                onClick={handleConfirmBooking}
                disabled={loading}
                className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-primary/90 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? "Confirming..." : "Confirm Booking"} <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-muted-foreground text-sm mt-4">
                By confirming, you agree to our terms and conditions
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
              <p className="text-muted-foreground mb-8">
                Your booking has been confirmed. A confirmation email has been sent to you.
              </p>
              <p className="text-sm text-muted-foreground mb-6">Redirecting to your bookings...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
