import { NextResponse } from "next/server"
import ordersData from "@/seed_data/orders.json"

// In-memory storage per demo (in produzione usare database)
const orders = [...ordersData]

export async function GET() {
  return NextResponse.json(orders)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const newOrder = {
      order_id: `ord${Date.now()}`,
      user_id: body.user_id || "demo",
      customer_name: body.customer_name,
      customer_email: body.customer_email,
      customer_phone: body.customer_phone,
      shipping_address: body.shipping_address,
      amount_eur: body.amount_eur,
      product: body.product,
      quantity: body.quantity || 1,
      plan: body.plan || "basic",
      notes: body.notes || "",
      status: "demo-created",
      created_at: new Date().toISOString(),
    }

    orders.push(newOrder)

    return NextResponse.json(
      {
        order_id: newOrder.order_id,
        status: "demo-created",
        message: "Order created successfully (demo)",
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
