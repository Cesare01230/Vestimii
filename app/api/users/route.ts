import { NextResponse } from "next/server"
import usersData from "@/seed_data/users.json"

export async function GET() {
  return NextResponse.json(usersData)
}
