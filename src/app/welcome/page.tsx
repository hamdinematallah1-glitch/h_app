"use client";

import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white flex flex-col safe-bottom">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="w-48 h-48 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full flex items-center justify-center">
            <span className="text-8xl">🚗</span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl font-black">H</span>
          </div>
        </div>

        <h1 className="text-3xl font-black text-dark text-center mb-3">
          مرحباً بك في H
        </h1>
        <p className="text-gray-500 text-center text-lg leading-relaxed max-w-xs">
          تطبيق التوصيل الأول في أسيوط الجديدة
          <br />
          اطلب توصيلة أو اشتغل سائق
        </p>
      </div>

      {/* Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <button
          onClick={() => router.push("/login")}
          className="w-full bg-primary text-white font-bold py-4 rounded-2xl text-lg shadow-lg shadow-primary/30 active:scale-[0.98] transition-transform"
        >
          تسجيل الدخول
        </button>
        
        <button
          onClick={() => router.push("/register")}
          className="w-full bg-dark text-white font-bold py-4 rounded-2xl text-lg active:scale-[0.98] transition-transform"
        >
          إنشاء حساب جديد
        </button>
      </div>
    </div>
  );
}
