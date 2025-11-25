"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronRight, MapPin, Calendar, Users } from "lucide-react"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            GroundBook
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/search" className="text-foreground hover:text-primary transition">
              Search
            </Link>
            <Link href="/login" className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-balance mb-6">
            Book Your Perfect <span className="text-primary">Football Ground</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Discover, compare, and book sports facilities from top colleges and institutions in your area.
          </p>

          {/* Search Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <input
                  type="text"
                  placeholder="College or Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <input type="date" className="w-full bg-transparent outline-none text-foreground" />
              </div>
              <Link
                href={`/search?location=${location}`}
                className="bg-primary text-white rounded-lg px-6 py-3 font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
              >
                Search <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instant Availability</h3>
              <p className="text-muted-foreground">See real-time availability and book your slot instantly</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trusted Venues</h3>
              <p className="text-muted-foreground">Verified sports facilities from top institutions</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <ChevronRight className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Easy Management</h3>
              <p className="text-muted-foreground">Manage your bookings and cancellations effortlessly</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to book your game?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of players and teams booking grounds instantly</p>
          <Link
            href="/signup"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  )
}
