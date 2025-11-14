import { NextResponse } from "next/server"
import wardrobeData from "@/seed_data/wardrobe_seed.json"

export async function GET() {
  return NextResponse.json({ items: wardrobeData })
}
