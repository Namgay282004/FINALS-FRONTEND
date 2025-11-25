"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

interface AvailabilityCalendarProps {
  selectedDate: Date | null
  setSelectedDate: (date: Date) => void
}

export default function AvailabilityCalendar({ selectedDate, setSelectedDate }: AvailabilityCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const daysInMonth = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  // Simulate unavailable dates
  const unavailableDates = [5, 12, 25]

  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-3">Select Date</label>
      <div className="bg-secondary rounded-lg p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-semibold text-foreground">
            {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </h4>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-1 hover:bg-accent/20 rounded transition">
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
            <button onClick={nextMonth} className="p-1 hover:bg-accent/20 rounded transition">
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          </div>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {emptyDays.map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {days.map((day) => {
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
            const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString()
            const isUnavailable = unavailableDates.includes(day)
            const isDisabled = date < new Date()

            return (
              <button
                key={day}
                onClick={() => !isDisabled && !isUnavailable && setSelectedDate(date)}
                disabled={isDisabled || isUnavailable}
                className={`p-2 rounded text-sm font-medium transition ${
                  isSelected
                    ? "bg-primary text-white"
                    : isUnavailable
                      ? "bg-red-100 text-red-600 cursor-not-allowed"
                      : isDisabled
                        ? "text-muted-foreground cursor-not-allowed"
                        : "bg-white text-foreground hover:bg-accent/20"
                }`}
              >
                {day}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
