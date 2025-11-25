"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

export default function UserHeader() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-accent/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/search" className="text-2xl font-bold text-primary">
          GroundBook
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/search" className="text-foreground hover:text-primary transition text-sm font-medium">
            Search Grounds
          </Link>
          <Link href="/bookings" className="text-foreground hover:text-primary transition text-sm font-medium">
            My Bookings
          </Link>
        </nav>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-bold text-sm hover:shadow-md transition"
            title="Profile menu"
          >
            {user.name?.charAt(0).toUpperCase() || "U"}
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-accent/20 overflow-hidden">
              {/* User Info */}
              <div className="px-4 py-4 border-b border-accent/20">
                <p className="text-sm font-semibold text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
              </div>

              {/* Menu Items */}
              <Link
                href="/profile"
                onClick={() => setShowMenu(false)}
                className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-secondary transition text-sm"
              >
                <span>👤</span>
                View Profile
              </Link>

              <Link
                href="/bookings"
                onClick={() => setShowMenu(false)}
                className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-secondary transition text-sm md:hidden"
              >
                <span>📅</span>
                My Bookings
              </Link>

              <Link
                href="/search"
                onClick={() => setShowMenu(false)}
                className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-secondary transition text-sm md:hidden"
              >
                <span>🔍</span>
                Search Grounds
              </Link>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition text-sm border-t border-accent/20 font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
