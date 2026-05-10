"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !password) return;
    
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "خطأ في التسجيل");
        return;
      }

      localStorage.setItem("h_token", data.token);
      localStorage.setItem("h_user", JSON.stringify(data.user));

      if (data.user.role === "driver") router.replace("/driver");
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
      <div className="px-4 pt-12 pb-6">
        <button onClick={() => step === 1 ? router.back() : setStep(1)} className="text-2xl mb-6">→</button>
        <h1 className="text-3xl font-black text-dark">
          {step === 1 ? "إنشاء حساب" : "بياناتك"}
        </h1>
        <p className="text-gray-500 mt-2">
          {step === 1 ? "اختر نوع حسابك" : "أدخل بياناتك"}
        </p>
        
        {/* Progress */}
        <div className="flex gap-2 mt-4">
          <div className={`h-1 flex-1 rounded-full ${step >= 1 ? "bg-primary" : "bg-gray-200"}`}></div>
          <div className={`h-1 flex-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-gray-200"}`}></div>
        </div>
      </div>

      {/* Step 1: Choose Role */}
      {step === 1 && (
        <div className="flex-1 px-4">
          <div className="space-y-4">
            {/* Rider */}
            <button
              onClick={() => { setRole("rider"); setStep(2); }}
              className="w-full bg-white border-2 border-gray-100 hover:border-primary rounded-3xl p-6 text-right transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl">
                  👤
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-dark">راكب</h3>
                  <p className="text-gray-500 mt-1">اطلب توصيلة لأي مكان</p>
                </div>
                <span className="text-2xl text-gray-300">←</span>
              </div>
            </button>

            {/* Driver */}
            <button
              onClick={() => { setRole("driver"); setStep(2); }}
              className="w-full bg-white border-2 border-gray-100 hover:border-primary rounded-3xl p-6 text-right transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center text-4xl">
                  🚗
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-dark">سائق</h3>
                  <p className="text-gray-500 mt-1">اشتغل واربح فلوس</p>
                </div>
                <span className="text-2xl text-gray-300">←</span>
              </div>
            </button>
          </div>

          <p className="text-center text-gray-500 mt-8">
            لديك حساب؟{" "}
            <button onClick={() => router.push("/login")} className="text-primary font-bold">
              سجل دخول
            </button>
          </p>
        </div>
      )}

      {/* Step 2: Enter Details */}
      {step === 2 && (
        <form onSubmit={handleRegister} className="flex-1 px-4 flex flex-col">
          {/* Role badge */}
          <div className="bg-primary/10 rounded-2xl p-3 flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl">{role === "driver" ? "🚗" : "👤"}</span>
            <span className="font-bold text-primary">{role === "driver" ? "سائق" : "راكب"}</span>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-center mb-4">
              {error}
            </div>
          )}

          <div className="space-y-4 flex-1">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">الاسم</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اسمك الكامل"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-4 text-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-2">رقم الهاتف</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01xxxxxxxxx"
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-4 text-lg focus:outline-none focus:border-primary"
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
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-4 text-lg focus:outline-none focus:border-primary"
                dir="ltr"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !name || !phone || !password}
            className="w-full bg-primary disabled:opacity-50 text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-primary/30 mb-4 mt-4"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full spinner"></span>
                جاري التسجيل...
              </span>
            ) : "إنشاء الحساب"}
          </button>
        </form>
      )}
    </div>
  );
}
