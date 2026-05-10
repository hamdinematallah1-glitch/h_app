import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    // In demo mode, just return success
    return NextResponse.json({ id: parseInt(id), ...body });
  } catch (error) {
    console.error("Admin update store error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 500 });
  }
}
