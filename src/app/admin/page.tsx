"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"home" | "users" | "rides">("home");

  const stats = {
    riders: 156,
    drivers: 24,
    rides: 1250,
    revenue: 28500,
    commission: 4275,
  };

  const users = [
    { id: 1, name: "أحمد محمد", phone: "01100000001", role: "rider", status: "active" },
    { id: 2, name: "سارة أحمد", phone: "01100000002", role: "rider", status: "active" },
    { id: 3, name: "حسام إبراهيم", phone: "01500000001", role: "driver", status: "active" },
    { id: 4, name: "يوسف عبدالله", phone: "01500000002", role: "driver", status: "banned" },
  ];

  const recentRides = [
    { id: 1, rider: "أحمد", driver: "حسام", from: "الحي الأول", to: "الجامعة", fare: 25, status: "completed" },
    { id: 2, rider: "سارة", driver: "حسام", from: "السوق", to: "المستشفى", fare: 30, status: "completed" },
    { id: 3, rider: "محمود", driver: "-", from: "الحي الثاني", to: "المدرسة", fare: 20, status: "searching" },
  ];

  useEffect(() => {
    const userData = localStorage.getItem("h_user");
    if (!userData) { router.replace("/login"); return; }
    const user = JSON.parse(userData);
    if (user.role !== "admin") router.replace("/login");
  }, [router]);

  const logout = () => {
    localStorage.clear();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen bg-gray">
      {/* Header */}
      <div className="bg-dark text-white px-4 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <span className="text-white font-black">H</span>
            </div>
            <div>
              <h1 className="font-bold">لوحة التحكم</h1>
              <p className="text-gray-400 text-xs">المدير</p>
            </div>
          </div>
          <button onClick={logout} className="text-gray-400 text-sm">خروج</button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { key: "home" as const, label: "الرئيسية", icon: "📊" },
            { key: "users" as const, label: "المستخدمين", icon: "👥" },
            { key: "rides" as const, label: "الرحلات", icon: "🚗" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium ${
                tab === t.key ? "bg-primary" : "bg-white/10"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {/* Home Tab */}
        {tab === "home" && (
          <div className="space-y-4 animate-in">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-500 text-white rounded-2xl p-4">
                <p className="text-2xl font-black">{stats.riders}</p>
                <p className="text-blue-100 text-sm">👤 راكب</p>
              </div>
              <div className="bg-green-500 text-white rounded-2xl p-4">
                <p className="text-2xl font-black">{stats.drivers}</p>
                <p className="text-green-100 text-sm">🚗 سائق</p>
              </div>
            </div>

            {/* Revenue */}
            <div className="bg-primary text-white rounded-2xl p-5">
              <p className="text-white/80 text-sm">💰 إجمالي الإيرادات</p>
              <p className="text-3xl font-black mt-1">{stats.revenue.toLocaleString()} ج.م</p>
              <div className="mt-3 pt-3 border-t border-white/20 flex justify-between">
                <span className="text-white/80">عمولتك (15%)</span>
                <span className="font-bold">{stats.commission.toLocaleString()} ج.م</span>
              </div>
            </div>

            {/* Total rides */}
            <div className="bg-white rounded-2xl p-5">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">📍 إجمالي الرحلات</p>
                  <p className="text-2xl font-black text-dark">{stats.rides}</p>
                </div>
                <span className="text-4xl">🚗</span>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {tab === "users" && (
          <div className="space-y-3 animate-in">
            <h2 className="font-bold text-lg">👥 المستخدمين</h2>
            {users.map((user) => (
              <div key={user.id} className="bg-white rounded-2xl p-4 flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
                  user.role === "driver" ? "bg-green-100" : "bg-blue-100"
                }`}>
                  {user.role === "driver" ? "🚗" : "👤"}
                </div>
                <div className="flex-1">
                  <p className="font-bold">{user.name}</p>
                  <p className="text-gray-500 text-sm" dir="ltr">{user.phone}</p>
                </div>
                <div className="text-left">
                  <span className={`px-2 py-1 rounded-lg text-xs ${
                    user.role === "driver" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                  }`}>
                    {user.role === "driver" ? "سائق" : "راكب"}
                  </span>
                  <p className={`text-xs mt-1 ${user.status === "banned" ? "text-red-500" : "text-green-500"}`}>
                    {user.status === "banned" ? "محظور" : "نشط"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rides Tab */}
        {tab === "rides" && (
          <div className="space-y-3 animate-in">
            <h2 className="font-bold text-lg">🚗 الرحلات</h2>
            {recentRides.map((ride) => (
              <div key={ride.id} className="bg-white rounded-2xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-bold">#{ride.id}</span>
                    <span className={`mr-2 px-2 py-0.5 rounded text-xs ${
                      ride.status === "completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {ride.status === "completed" ? "مكتملة" : "جاري البحث"}
                    </span>
                  </div>
                  <span className="font-bold text-primary">{ride.fare} ج.م</span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>👤 {ride.rider} → 🚗 {ride.driver}</p>
                  <p className="text-gray-400 text-xs mt-1">{ride.from} → {ride.to}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
