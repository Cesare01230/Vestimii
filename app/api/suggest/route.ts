import { NextResponse } from "next/server"
import outfitsData from "@/seed_data/outfits.json"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { user_id, weather, occasion } = body

    // Filtra outfit basati sui parametri (o restituisci tutti per demo)
    let suggestions = outfitsData

    if (occasion) {
      suggestions = suggestions.filter((o) => o.occasion === occasion)
    }

    if (weather) {
      suggestions = suggestions.filter((o) => o.weather_condition === weather)
    }

    // Se non ci sono match, restituisci tutti
    if (suggestions.length === 0) {
      suggestions = outfitsData
    }

    return NextResponse.json({
      suggestions: suggestions,
      user_id: user_id || "u1",
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
