"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function AdminProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    phone: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const token = localStorage.getItem("token")

    if (!token || !userData) {
      router.push("/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "college_admin") {
      router.push("/search")
      return
    }

    setUser(parsedUser)
    setFormData({
      name: parsedUser.name || "",
      email: parsedUser.email || "",
      college: parsedUser.college || "",
      phone: parsedUser.phone || "",
    })
  }, [router])

  const handleSaveProfile = () => {
    const updatedUser = { ...user, ...formData }
    localStorage.setItem("user", JSON.stringify(updatedUser))
    setUser(updatedUser)
    setIsEditing(false)
  }

  if (!user) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-white border-b border-accent/20 mb-8">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/admin/dashboard" className="text-primary hover:underline text-sm mb-4 inline-block">
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Profile Header Background */}
          <div className="h-32 bg-gradient-to-r from-primary/10 to-primary/5"></div>

          {/* Profile Content */}
          <div className="px-8 pb-8">
            {/* Avatar and Basic Info */}
            <div className="flex flex-col md:flex-row md:items-end md:gap-8 -mt-16 mb-8">
              {/* Circular Avatar */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-md">
                {user.name?.charAt(0).toUpperCase() || "A"}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-foreground mt-4 md:mt-0">{user.name}</h1>
                <p className="text-muted-foreground mt-1 text-base">{user.college}</p>
                <p className="text-sm text-primary font-medium mt-2">College Admin</p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold self-start md:self-auto"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {/* Divider */}
            <div className="border-b border-accent/20 mb-8"></div>

            {/* Profile Information */}
            {!isEditing ? (
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Full Name</p>
                    <p className="text-lg font-medium text-foreground mt-2">{user.name}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Email Address</p>
                    <p className="text-lg font-medium text-foreground mt-2">{user.email}</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">College Name</p>
                    <p className="text-lg font-medium text-foreground mt-2">{user.college}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Phone Number</p>
                    <p className="text-lg font-medium text-foreground mt-2">{user.phone || "Not provided"}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    College Name
                  </label>
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full px-4 py-3 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-accent/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  />
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setFormData({
                        name: user.name || "",
                        email: user.email || "",
                        college: user.college || "",
                        phone: user.phone || "",
                      })
                    }}
                    className="flex-1 px-4 py-3 border border-accent/20 text-foreground rounded-lg hover:bg-secondary transition font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Management Statistics Section */}
            <div className="mt-12 pt-8 border-t border-accent/20">
              <h3 className="text-xl font-bold text-foreground mb-4">Management Overview</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-secondary p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">0</p>
                  <p className="text-sm text-muted-foreground mt-1">Grounds</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">0</p>
                  <p className="text-sm text-muted-foreground mt-1">Total Bookings</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">0</p>
                  <p className="text-sm text-muted-foreground mt-1">Active</p>
                </div>
                <div className="bg-secondary p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold text-primary">0</p>
                  <p className="text-sm text-muted-foreground mt-1">Maintenance</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 pt-8 border-t border-accent/20">
              <h3 className="text-xl font-bold text-foreground mb-4">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/admin/grounds"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-sm font-semibold"
                >
                  Manage Grounds
                </Link>
                <Link
                  href="/admin/bookings"
                  className="px-4 py-2 bg-secondary border border-accent/20 text-foreground rounded-lg hover:bg-secondary/80 transition text-sm font-semibold"
                >
                  View Bookings
                </Link>
                <Link
                  href="/admin/maintenance"
                  className="px-4 py-2 bg-secondary border border-accent/20 text-foreground rounded-lg hover:bg-secondary/80 transition text-sm font-semibold"
                >
                  Maintenance Schedule
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
