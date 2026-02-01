"use client";
import { useEffect, useState } from "react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Minimum 1.5 saniye göster, sonra fade out yap
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Animasyon tamamlandığında callback çağır
      setTimeout(() => {
        onComplete();
      }, 500); // fade out animasyonu süresi
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <h1><strong>Influencer App</strong></h1>
        <div className="splash-loader">
          <div className="loader-dot"></div>
          <div className="loader-dot"></div>
          <div className="loader-dot"></div>
        </div>
      </div>
    </div>
  );
}
