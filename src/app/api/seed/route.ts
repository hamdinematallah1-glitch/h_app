import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ success: true, message: "Demo mode - data already loaded" });
}

export async function GET() {
  return NextResponse.json({ success: true, message: "Demo mode - data already loaded" });
}
