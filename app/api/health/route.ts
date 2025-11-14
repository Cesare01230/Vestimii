import { NextResponse } from "next/server"

let demoMode = true

export async function GET() {
  return NextResponse.json({
    status: "ok",
    demoMode: demoMode,
    timestamp: new Date().toISOString(),
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (typeof body.demoMode === "boolean") {
      demoMode = body.demoMode
    }
    return NextResponse.json({
      status: "ok",
      demoMode: demoMode,
    })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
