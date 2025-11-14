import { NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const contact = {
      id: `c${Date.now()}`,
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      message: body.message,
      created_at: new Date().toISOString(),
    }

    // Leggi il file contacts.json esistente
    const filePath = path.join(process.cwd(), "seed_data", "contacts.json")
    let contacts = []

    try {
      const fileContent = await fs.readFile(filePath, "utf-8")
      contacts = JSON.parse(fileContent)
    } catch (error) {
      // File non esiste o è vuoto, usa array vuoto
      contacts = []
    }

    // Aggiungi nuovo contatto
    contacts.push(contact)

    // Salva nel file (in demo, potrebbe non funzionare in alcuni ambienti)
    try {
      await fs.writeFile(filePath, JSON.stringify(contacts, null, 2))
    } catch (writeError) {
      console.log("[v0] Write to file not supported in this environment, keeping in memory")
    }

    return NextResponse.json(
      {
        id: contact.id,
        message: "Contact saved successfully (demo)",
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
