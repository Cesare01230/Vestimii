import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    // Simula riconoscimento capo
    const body = await request.json()

    // Mock response con dati simulati
    const mockItem = {
      id: `w${Math.floor(Math.random() * 1000)}`,
      name: "T-shirt Bianca",
      category: "top",
      color: "bianco",
      material: "cotone",
      brand: "H&M",
      score: 0.92,
    }

    return NextResponse.json(mockItem)
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
