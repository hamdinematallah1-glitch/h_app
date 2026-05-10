"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface RideRequest {
  id: number;
  rider: string;
  from: string;
  to: string;
  fare: number;
}

export default function DriverPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const [currentRide, setCurrentRide] = useState<RideRequest | null>(null);
  const [rideStep, setRideStep] = useState<"none" | "accepted" | "arrived" | "riding">("none");
  const [earnings, setEarnings] = useState(0);
  const [rides, setRides] = useState(0);

  // Demo ride requests
  const [requests, setRequests] = useState<RideRequest[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem("h_user");
    if (!userData) { router.replace("/login"); return; }
    setUser(JSON.parse(userData));
  }, [router]);

  // Simulate incoming requests when online
  useEffect(() => {
    if (!isOnline || currentRide) return;
    
    const interval = setInterval(() => {
      const names = ["أحمد محمد", "سارة أحمد", "محمود خالد", "فاطمة علي"];
      const places = ["الحي الأول", "الجامعة", "المستشفى", "السوق", "المدرسة", "الحي الثاني"];
      
      const newRequest: RideRequest = {
        id: Date.now(),
        rider: names[Math.floor(Math.random() * names.length)],
        from: places[Math.floor(Math.random() * places.length)],
        to: places[Math.floor(Math.random() * places.length)],
        fare: 15 + Math.floor(Math.random() * 30),
      };
      
      setRequests(prev => [newRequest, ...prev.slice(0, 2)]);
    }, 5000);

    return () => clearInterval(interval);
  }, [isOnline, currentRide]);

  const acceptRide = (ride: RideRequest) => {
    setCurrentRide(ride);
    setRequests([]);
    setRideStep("accepted");
  };

  const rejectRide = (id: number) => {
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const completeStep = () => {
    if (rideStep === "accepted") setRideStep("arrived");
    else if (rideStep === "arrived") setRideStep("riding");
    else if (rideStep === "riding" && currentRide) {
      setEarnings(prev => prev + currentRide.fare);
      setRides(prev => prev + 1);
      setCurrentRide(null);
      setRideStep("none");
    }
  };

  const logout = () => {
    localStorage.clear();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-gray flex flex-col">
      {/* Header */}
      <div className="bg-dark text-white px-4 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-400 text-sm">مرحباً</p>
            <h1 className="text-xl font-bold">{user?.name || "..."}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`px-4 py-2 rounded-xl font-bold text-sm ${
                isOnline ? "bg-green-500" : "bg-gray-600"
              }`}
            >
              {isOnline ? "🟢 متصل" : "⚫ غير متصل"}
            </button>
            <button onClick={logout} className="text-gray-400 text-sm">خروج</button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 rounded-2xl p-4 text-center">
            <p className="text-2xl font-black text-primary">{earnings}</p>
            <p className="text-gray-400 text-sm">ج.م اليوم</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 text-center">
            <p className="text-2xl font-black text-primary">{rides}</p>
            <p className="text-gray-400 text-sm">رحلات</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4">
        {/* Not online */}
        {!isOnline && !currentRide && (
          <div className="flex-1 flex flex-col items-center justify-center py-16 animate-in">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-4xl mb-4">
              😴
            </div>
            <h2 className="text-xl font-bold text-dark mb-2">أنت غير متصل</h2>
            <p className="text-gray-500 text-center mb-6">اتصل لاستقبال طلبات الركاب</p>
            <button
              onClick={() => setIsOnline(true)}
              className="bg-primary text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-primary/30"
            >
              🟢 اتصل الآن
            </button>
          </div>
        )}

        {/* Online, waiting for requests */}
        {isOnline && !currentRide && (
          <div className="animate-in">
            {requests.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-16">
                <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full spinner mb-4"></div>
                <h2 className="text-lg font-bold text-dark mb-2">جاري البحث...</h2>
                <p className="text-gray-500 text-center">في انتظار طلبات الركاب</p>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="font-bold text-lg mb-3">🔔 طلبات جديدة</h2>
                {requests.map((req) => (
                  <div key={req.id} className="bg-white rounded-2xl p-4 shadow-sm animate-in">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                        👤
                      </div>
                      <div className="flex-1">
                        <p className="font-bold">{req.rider}</p>
                        <p className="text-primary font-bold text-lg">{req.fare} ج.م</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-3 mb-3 text-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        <span>{req.from}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        <span>{req.to}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => rejectRide(req.id)}
                        className="flex-1 bg-gray-100 text-gray-600 font-bold py-3 rounded-xl"
                      >
                        رفض
                      </button>
                      <button
                        onClick={() => acceptRide(req)}
                        className="flex-1 bg-primary text-white font-bold py-3 rounded-xl"
                      >
                        قبول ✓
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Current ride */}
        {currentRide && (
          <div className="animate-in">
            <div className={`rounded-2xl p-4 text-white text-center mb-4 ${
              rideStep === "accepted" ? "bg-blue-500" :
              rideStep === "arrived" ? "bg-purple-500" :
              "bg-green-500"
            }`}>
              <span className="text-3xl">
                {rideStep === "accepted" ? "🚗" : rideStep === "arrived" ? "📍" : "🛣️"}
              </span>
              <h2 className="font-bold mt-2">
                {rideStep === "accepted" ? "متجه للراكب" :
                 rideStep === "arrived" ? "وصلت للراكب" :
                 "الرحلة جارية"}
              </h2>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div className="flex-1">
                  <p className="font-bold text-lg">{currentRide.rider}</p>
                  <a href="tel:01100000001" className="text-primary text-sm">📞 اتصل</a>
                </div>
                <p className="text-2xl font-black text-primary">{currentRide.fare} ج.م</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="font-medium">{currentRide.from}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="font-medium">{currentRide.to}</span>
                </div>
              </div>

              <button
                onClick={completeStep}
                className={`w-full text-white font-bold py-4 rounded-2xl ${
                  rideStep === "accepted" ? "bg-blue-500" :
                  rideStep === "arrived" ? "bg-purple-500" :
                  "bg-green-500"
                }`}
              >
                {rideStep === "accepted" ? "وصلت للراكب" :
                 rideStep === "arrived" ? "بدء الرحلة" :
                 "✅ إنهاء الرحلة"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
