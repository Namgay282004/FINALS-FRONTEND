import { type NextRequest, NextResponse } from "next/server"

// Mock database - in production, use a real database
const users: any[] = []
let tokenCounter = 1

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, role, college } = body

    // Validation
    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if user already exists
    if (users.some((u) => u.email === email)) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // In production, hash this!
      role,
      college: role === "college_admin" ? college : null,
      createdAt: new Date(),
    }

    users.push(newUser)

    // Generate token
    const token = `token_${tokenCounter++}`

    return NextResponse.json({
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        college: newUser.college,
      },
      token,
    })
  } catch (error) {
    console.error("[v0] Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
