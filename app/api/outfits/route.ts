import { NextResponse } from "next/server"
import outfitsData from "@/seed_data/outfits.json"

export async function GET() {
  return NextResponse.json({ outfits: outfitsData })
}
