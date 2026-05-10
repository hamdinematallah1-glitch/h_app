"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !password) return;
    
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "خطأ في الدخول");
        return;
      }

      localStorage.setItem("h_token", data.token);
      localStorage.setItem("h_user", JSON.stringify(data.user));

      if (data.user.role === "admin") router.replace("/admin");
      else if (data.user.role === "driver") router.replace("/driver");
      else router.replace("/rider");
    } catch {
      setError("حدث خطأ في الاتصال");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col safe-bottom">
      {/* Header */}
      <div className="px-4 pt-12 pb-8">
        <button onClick={() => router.back()} className="text-2xl mb-6">→</button>
        <h1 className="text-3xl font-black text-dark">تسجيل الدخول</h1>
        <p className="text-gray-500 mt-2">أدخل رقم هاتفك وكلمة المرور</p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="flex-1 px-4 flex flex-col">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-center mb-4 animate-in">
            {error}
          </div>
        )}

        <div className="space-y-4 flex-1">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">رقم الهاتف</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01xxxxxxxxx"
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-4 text-lg focus:outline-none focus:border-primary transition-colors"
              dir="ltr"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-4 text-lg focus:outline-none focus:border-primary transition-colors"
              dir="ltr"
            />
          </div>
        </div>

        {/* Quick Login */}
        <div className="py-4 border-t border-gray-100 mb-4">
          <p className="text-xs text-gray-400 text-center mb-3">دخول سريع للتجربة</p>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => { setPhone("01100000001"); setPassword("123456"); }}
              className="bg-blue-50 text-blue-700 py-3 rounded-xl text-sm font-medium">
              👤 راكب
            </button>
            <button type="button" onClick={() => { setPhone("01500000001"); setPassword("123456"); }}
              className="bg-green-50 text-green-700 py-3 rounded-xl text-sm font-medium">
              🚗 سائق
            </button>
            <button type="button" onClick={() => { setPhone("01000000000"); setPassword("admin123"); }}
              className="bg-purple-50 text-purple-700 py-3 rounded-xl text-sm font-medium">
              ⚙️ مدير
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !phone || !password}
          className="w-full bg-primary disabled:opacity-50 text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-primary/30 mb-4"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner"></span>
              جاري الدخول...
            </span>
          ) : "دخول"}
        </button>

        <p className="text-center text-gray-500 pb-4">
          ليس لديك حساب؟{" "}
          <button type="button" onClick={() => router.push("/register")} className="text-primary font-bold">
            سجل الآن
          </button>
        </p>
      </form>
    </div>
  );
}
