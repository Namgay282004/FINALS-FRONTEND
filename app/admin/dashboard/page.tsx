"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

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
  }, [router])

  if (!user) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome, {user.name}!</h1>
        <p className="text-muted-foreground text-lg">{user.college} • College Admin</p>
      </div>

      {/* Quick Action Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Link href="/admin/grounds">
          <div className="bg-white rounded-xl p-6 hover:shadow-lg transition cursor-pointer h-full border border-accent/20">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Manage Grounds</h3>
            <p className="text-sm text-muted-foreground">Add, edit, and manage sports grounds</p>
          </div>
        </Link>

        <Link href="/admin/bookings">
          <div className="bg-white rounded-xl p-6 hover:shadow-lg transition cursor-pointer h-full border border-accent/20">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">View Bookings</h3>
            <p className="text-sm text-muted-foreground">Monitor and manage all bookings</p>
          </div>
        </Link>

        <Link href="/admin/maintenance">
          <div className="bg-white rounded-xl p-6 hover:shadow-lg transition cursor-pointer h-full border border-accent/20">
            <div className="text-4xl mb-4">🔧</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Schedule Maintenance</h3>
            <p className="text-sm text-muted-foreground">Plan maintenance periods</p>
          </div>
        </Link>

        <div className="bg-white rounded-xl p-6 border border-accent/20 h-full">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Analytics</h3>
          <p className="text-sm text-muted-foreground">View statistics and bookings</p>
        </div>
      </div>

      {/* Stats Section */}
      <h2 className="text-2xl font-bold text-foreground mb-6">Quick Stats</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-8 border border-accent/20">
          <p className="text-muted-foreground text-sm mb-3">This Month Bookings</p>
          <p className="text-5xl font-bold text-primary">24</p>
          <p className="text-sm text-green-600 mt-3">↑ 12% from last month</p>
        </div>

        <div className="bg-white rounded-xl p-8 border border-accent/20">
          <p className="text-muted-foreground text-sm mb-3">Active Grounds</p>
          <p className="text-5xl font-bold text-primary">3</p>
          <p className="text-sm text-muted-foreground mt-3">All in good standing</p>
        </div>

        <div className="bg-white rounded-xl p-8 border border-accent/20">
          <p className="text-muted-foreground text-sm mb-3">Scheduled Maintenance</p>
          <p className="text-5xl font-bold text-primary">2</p>
          <p className="text-sm text-muted-foreground mt-3">This month</p>
        </div>
      </div>
    </div>
  )
}
