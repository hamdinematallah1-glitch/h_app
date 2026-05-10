"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const token = localStorage.getItem("h_token");
      const user = localStorage.getItem("h_user");
      
      if (token && user) {
        const userData = JSON.parse(user);
        if (userData.role === "admin") router.replace("/admin");
        else if (userData.role === "driver") router.replace("/driver");
        else router.replace("/rider");
      } else {
        router.replace("/welcome");
      }
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
      <div className="text-center animate-in">
        {/* Logo */}
        <div className="w-28 h-28 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
          <span className="text-6xl font-black text-primary">H</span>
        </div>
        
        <h1 className="text-white text-3xl font-black mb-2">H</h1>
        <p className="text-white/80 text-lg">توصيل أسيوط الجديدة</p>
        
        {/* Loading */}
        <div className="mt-8 flex justify-center gap-1">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse-slow" style={{animationDelay: '0s'}}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse-slow" style={{animationDelay: '0.2s'}}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse-slow" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </div>
  );
}
