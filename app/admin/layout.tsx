"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-card border-r border-border">
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold text-primary">GroundBook Admin</h1>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-foreground hover:bg-primary hover:text-white"
          >
            📊 Dashboard
          </Link>

          <Link
            href="/admin/grounds"
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-foreground hover:bg-primary hover:text-white"
          >
            📍 Grounds
          </Link>

          <Link
            href="/admin/bookings"
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-foreground hover:bg-primary hover:text-white"
          >
            📅 Bookings
          </Link>

          <Link
            href="/admin/maintenance"
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-foreground hover:bg-primary hover:text-white"
          >
            🔧 Maintenance
          </Link>

          <Link
            href="/admin/profile"
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-foreground hover:bg-primary hover:text-white"
          >
            👤 Profile
          </Link>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition w-full"
          >
            🚪 Logout
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-secondary">{children}</div>
    </div>
  )
}
