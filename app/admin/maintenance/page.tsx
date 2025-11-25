"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface MaintenanceSchedule {
  id: string
  groundName: string
  startDate: string
  endDate: string
  reason: string
  conflictingBookings: number
}

const MOCK_MAINTENANCE: MaintenanceSchedule[] = [
  {
    id: "1",
    groundName: "Central Football Ground",
    startDate: "2024-12-25",
    endDate: "2024-12-27",
    reason: "Turf maintenance and repair",
    conflictingBookings: 0,
  },
]

export default function MaintenancePage() {
  const router = useRouter()
  const [maintenance, setMaintenance] = useState<MaintenanceSchedule[]>(MOCK_MAINTENANCE)
  const [showForm, setShowForm] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [formData, setFormData] = useState({
    groundName: "",
    startDate: "",
    endDate: "",
    reason: "",
  })

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }
    setIsAuthenticated(true)
  }, [router])

  const handleAddMaintenance = (e: React.FormEvent) => {
    e.preventDefault()

    const newMaintenance: MaintenanceSchedule = {
      id: String(maintenance.length + 1),
      groundName: formData.groundName,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      conflictingBookings: 0,
    }

    setMaintenance([...maintenance, newMaintenance])
    setFormData({ groundName: "", startDate: "", endDate: "", reason: "" })
    setShowForm(false)
  }

  const handleDeleteMaintenance = (id: string) => {
    if (confirm("Are you sure you want to delete this maintenance schedule?")) {
      setMaintenance(maintenance.filter((m) => m.id !== id))
    }
  }

  if (!isAuthenticated) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href="/admin/dashboard" className="text-primary hover:underline text-sm mb-4 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Maintenance Schedule</h1>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
        >
          + Schedule Maintenance
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <form onSubmit={handleAddMaintenance} className="bg-white rounded-xl p-8 mb-8 border border-accent/20">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Schedule New Maintenance</h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Ground</label>
              <select
                value={formData.groundName}
                onChange={(e) => setFormData({ ...formData, groundName: e.target.value })}
                required
                className="w-full px-4 py-2 border border-accent/20 rounded-lg outline-none text-foreground bg-background"
              >
                <option value="">Select Ground</option>
                <option value="Central Football Ground">Central Football Ground</option>
                <option value="North Ground - Turf">North Ground - Turf</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Reason</label>
              <input
                type="text"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="e.g., Turf maintenance"
                required
                className="w-full px-4 py-2 border border-accent/20 rounded-lg outline-none text-foreground placeholder:text-muted-foreground bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                required
                className="w-full px-4 py-2 border border-accent/20 rounded-lg outline-none text-foreground bg-background"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                required
                className="w-full px-4 py-2 border border-accent/20 rounded-lg outline-none text-foreground bg-background"
              />
            </div>
          </div>

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
            <div className="text-sm text-yellow-700">
              ⚠️ Overlapping bookings will be automatically cancelled and users will be notified.
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Schedule
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Schedule List */}
      <div className="bg-white rounded-xl overflow-hidden border border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent/20 bg-secondary">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Ground</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Start Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">End Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Reason</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Impact</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {maintenance.map((sched) => (
                <tr key={sched.id} className="border-b border-accent/20 hover:bg-secondary/50 transition">
                  <td className="px-6 py-4 font-medium text-foreground">{sched.groundName}</td>
                  <td className="px-6 py-4 text-foreground">{new Date(sched.startDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-foreground">{new Date(sched.endDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-muted-foreground">{sched.reason}</td>
                  <td className="px-6 py-4">
                    {sched.conflictingBookings > 0 && (
                      <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                        {sched.conflictingBookings} cancelled
                      </span>
                    )}
                    {sched.conflictingBookings === 0 && <span className="text-green-700 text-sm">✓ No conflicts</span>}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDeleteMaintenance(sched.id)}
                      className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
                    >
                      🗑️
                    </button>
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
