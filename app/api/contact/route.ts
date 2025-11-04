import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const data = await req.json().catch(() => null);
  if (!data || !data.name || !data.email || !data.message) {
    return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
    }
  // In a real system, enqueue email/CRM here.
  return NextResponse.json({ ok: true });
}
