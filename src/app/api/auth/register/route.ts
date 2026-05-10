import { NextRequest, NextResponse } from "next/server";
import { findUserByPhone, createUser } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const { name, phone, password, role } = await req.json();

    if (!name || !phone || !password) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 });
    }

    if (findUserByPhone(phone)) {
      return NextResponse.json({ error: "رقم الهاتف مسجل مسبقاً" }, { status: 409 });
    }

    const validRole = role === "driver" ? "driver" : "rider";
    const user = createUser({ name, phone, password, role: validRole });

    const token = Buffer.from(JSON.stringify({ userId: user.id, role: user.role })).toString('base64');

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 500 });
  }
}
