import { type NextRequest, NextResponse } from "next/server"

// Mock database - same as signup
const users: any[] = [
  {
    id: 1,
    name: "Test User",
    email: "user@example.com",
    password: "password123",
    role: "user",
    college: null,
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@example.com",
    password: "password123",
    role: "college_admin",
    college: "Tech University",
  },
]
let tokenCounter = 100

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    // Find user
    const user = users.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Generate token
    const token = `token_${tokenCounter++}`

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        college: user.college,
      },
      token,
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
