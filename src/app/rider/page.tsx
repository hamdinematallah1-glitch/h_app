"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RiderPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [step, setStep] = useState<"input" | "confirm" | "searching" | "found" | "riding">("input");
  const [fare, setFare] = useState(25);

  useEffect(() => {
    const userData = localStorage.getItem("h_user");
    if (!userData) { router.replace("/login"); return; }
    setUser(JSON.parse(userData));
  }, [router]);

  const searchRide = () => {
    if (!from || !to) return;
    const randomFare = 15 + Math.floor(Math.random() * 30);
    setFare(randomFare);
    setStep("confirm");
  };

  const confirmRide = () => {
    setStep("searching");
    setTimeout(() => setStep("found"), 3000);
  };

  const logout = () => {
    localStorage.clear();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-gray flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">أهلاً</p>
            <h1 className="text-xl font-bold text-dark">{user?.name || "..."}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-black">H</span>
            </div>
            <button onClick={logout} className="text-gray-400 text-sm">خروج</button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {/* Step: Input */}
        {step === "input" && (
          <div className="animate-in">
            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="text-2xl">📍</span> إلى أين؟
              </h2>

              <div className="space-y-3">
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-green-500 rounded-full"></div>
                  <input
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="من أين؟ (نقطة الانطلاق)"
                    className="w-full bg-gray-50 rounded-2xl pr-10 pl-4 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full"></div>
                  <input
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="إلى أين؟ (الوجهة)"
                    className="w-full bg-gray-50 rounded-2xl pr-10 pl-4 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <button
                onClick={searchRide}
                disabled={!from || !to}
                className="w-full bg-primary disabled:opacity-50 text-white font-bold py-4 rounded-2xl text-lg mt-4 shadow-lg shadow-primary/30"
              >
                🔍 ابحث عن سائق
              </button>
            </div>

            {/* Quick locations */}
            <div className="mt-4">
              <p className="text-gray-500 text-sm mb-3">أماكن سريعة</p>
              <div className="flex gap-2 flex-wrap">
                {["الجامعة", "المستشفى", "السوق", "المدرسة"].map((place) => (
                  <button
                    key={place}
                    onClick={() => setTo(place)}
                    className="bg-white px-4 py-2 rounded-xl text-sm font-medium text-gray-600"
                  >
                    {place}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step: Confirm */}
        {step === "confirm" && (
          <div className="animate-in">
            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <h2 className="text-lg font-bold mb-4">تأكيد الرحلة</h2>

              <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5"></div>
                  <div>
                    <p className="text-xs text-gray-400">من</p>
                    <p className="font-medium">{from}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5"></div>
                  <div>
                    <p className="text-xs text-gray-400">إلى</p>
                    <p className="font-medium">{to}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center py-4 border-t border-gray-100">
                <span className="text-gray-500">السعر المتوقع</span>
                <span className="text-3xl font-black text-primary">{fare} ج.م</span>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setStep("input")}
                  className="flex-1 bg-gray-100 text-gray-600 font-bold py-4 rounded-2xl"
                >
                  رجوع
                </button>
                <button
                  onClick={confirmRide}
                  className="flex-1 bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30"
                >
                  تأكيد ✓
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step: Searching */}
        {step === "searching" && (
          <div className="animate-in flex-1 flex flex-col items-center justify-center py-16">
            <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full spinner mb-6"></div>
            <h2 className="text-xl font-bold text-dark mb-2">جاري البحث...</h2>
            <p className="text-gray-500">نبحث عن سائق قريب منك</p>
            
            <button
              onClick={() => setStep("input")}
              className="mt-8 text-red-500 font-medium"
            >
              إلغاء
            </button>
          </div>
        )}

        {/* Step: Found */}
        {step === "found" && (
          <div className="animate-in">
            <div className="bg-green-500 text-white rounded-3xl p-6 text-center mb-4">
              <span className="text-4xl">✅</span>
              <h2 className="text-xl font-bold mt-3">تم العثور على سائق!</h2>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
                  🚗
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">حسام إبراهيم</h3>
                  <p className="text-gray-500 text-sm">هيونداي أكسنت - أبيض</p>
                  <p className="text-primary font-medium">⭐ 4.8</p>
                </div>
                <a href="tel:01500000001" className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-xl">
                  📞
                </a>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4">
                <p className="text-sm text-gray-500">رقم اللوحة</p>
                <p className="font-bold text-lg" dir="ltr">أس ي ط ١٢٣٤</p>
              </div>

              <div className="flex justify-between items-center py-4 border-t border-gray-100 mt-4">
                <span className="text-gray-500">السعر</span>
                <span className="text-2xl font-black text-primary">{fare} ج.م</span>
              </div>

              <button
                onClick={() => setStep("riding")}
                className="w-full bg-primary text-white font-bold py-4 rounded-2xl mt-4"
              >
                السائق وصل - بدء الرحلة
              </button>
            </div>
          </div>
        )}

        {/* Step: Riding */}
        {step === "riding" && (
          <div className="animate-in">
            <div className="bg-primary text-white rounded-3xl p-6 text-center mb-4">
              <span className="text-4xl">🚗</span>
              <h2 className="text-xl font-bold mt-3">الرحلة جارية...</h2>
              <p className="text-white/80 mt-1">استمتع برحلتك</p>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5"></div>
                <p className="font-medium">{from}</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5"></div>
                <p className="font-medium">{to}</p>
              </div>

              <div className="flex justify-between items-center py-4 border-t border-gray-100 mt-4">
                <span className="text-gray-500">السعر</span>
                <span className="text-2xl font-black text-primary">{fare} ج.م</span>
              </div>

              <button
                onClick={() => { setStep("input"); setFrom(""); setTo(""); }}
                className="w-full bg-green-500 text-white font-bold py-4 rounded-2xl mt-4"
              >
                ✅ وصلت - إنهاء الرحلة
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
