import { NextRequest, NextResponse } from "next/server";
import { findUserByPhone } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const { phone, password } = await req.json();

    if (!phone || !password) {
      return NextResponse.json({ error: "رقم الهاتف وكلمة المرور مطلوبان" }, { status: 400 });
    }

    const user = findUserByPhone(phone);

    if (!user || user.password !== password) {
      return NextResponse.json({ error: "بيانات الدخول غير صحيحة" }, { status: 401 });
    }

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
    console.error("Login error:", error);
    return NextResponse.json({ error: "حدث خطأ" }, { status: 500 });
  }
}
