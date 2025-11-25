"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Ground {
  id: string
  name: string
  location: string
  capacity: number
  amenities: string[]
  status: "active" | "inactive"
}

const MOCK_GROUNDS: Ground[] = [
  {
    id: "1",
    name: "Central Football Ground",
    location: "Downtown Campus",
    capacity: 22,
    amenities: ["Floodlights", "Parking", "Changing Room"],
    status: "active",
  },
  {
    id: "2",
    name: "North Ground - Turf",
    location: "North Wing",
    capacity: 22,
    amenities: ["Artificial Turf", "Water Station"],
    status: "active",
  },
]

export default function AdminGroundsPage() {
  const router = useRouter()
  const [grounds, setGrounds] = useState<Ground[]>(MOCK_GROUNDS)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
    amenities: [] as string[],
  })

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }
    setIsAuthenticated(true)
  }, [router])

  const amenitiesOptions = [
    "Floodlights",
    "Parking",
    "Changing Room",
    "Water Station",
    "First Aid",
    "Artificial Turf",
    "Seating",
  ]

  const handleAddGround = () => {
    if (formData.name && formData.location && formData.capacity) {
      const newGround: Ground = {
        id: String(grounds.length + 1),
        name: formData.name,
        location: formData.location,
        capacity: Number.parseInt(formData.capacity),
        amenities: formData.amenities,
        status: "active",
      }
      setGrounds([...grounds, newGround])
      setFormData({ name: "", location: "", capacity: "", amenities: [] })
      setShowModal(false)
    }
  }

  const handleDeleteGround = (id: string) => {
    if (confirm("Are you sure you want to delete this ground?")) {
      setGrounds(grounds.filter((g) => g.id !== id))
    }
  }

  const toggleAmenity = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }))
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
          <h1 className="text-3xl font-bold text-foreground">Manage Grounds</h1>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
        >
          + Add Ground
        </button>
      </div>

      {/* Add Ground Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-foreground mb-6">Add New Ground</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Ground Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Central Football Ground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Downtown Campus"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Capacity (players)</label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  className="w-full px-4 py-2 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., 22"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Amenities</label>
                <div className="grid grid-cols-2 gap-2">
                  {amenitiesOptions.map((amenity) => (
                    <button
                      key={amenity}
                      onClick={() => toggleAmenity(amenity)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                        formData.amenities.includes(amenity)
                          ? "bg-primary text-white"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {amenity}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => {
                  setShowModal(false)
                  setFormData({ name: "", location: "", capacity: "", amenities: [] })
                }}
                className="flex-1 px-4 py-2 border border-accent/20 text-foreground rounded-lg hover:bg-secondary transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddGround}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
              >
                Add Ground
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-accent/20 bg-secondary">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Ground Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Location</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Capacity</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Amenities</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {grounds.map((ground) => (
                <tr key={ground.id} className="border-b border-accent/20 hover:bg-secondary/50 transition">
                  <td className="px-6 py-4 font-medium text-foreground">{ground.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{ground.location}</td>
                  <td className="px-6 py-4 text-foreground">{ground.capacity} players</td>
                  <td className="px-6 py-4 text-foreground">
                    <div className="flex flex-wrap gap-1">
                      {ground.amenities.map((amenity) => (
                        <span key={amenity} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                      {ground.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600">✏️</button>
                    <button
                      onClick={() => handleDeleteGround(ground.id)}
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
