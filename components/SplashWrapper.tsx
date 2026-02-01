'use client';

import { useState, useEffect } from 'react';
import { SplashScreen } from './SplashScreen';

export function SplashWrapper({ children }: { children: React.ReactNode }) {
  const [splashComplete, setSplashComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (splashComplete) {
      // Splash bittikten sonra kısa bir gecikmeyle içeriği göster
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 10);
      return () => clearTimeout(timer);
    }
  }, [splashComplete]);

  return (
    <>
      <SplashScreen onComplete={() => setSplashComplete(true)} />
      <div 
        style={{ 
          opacity: showContent ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out'
        }}
      >
        {children}
      </div>
    </>
  );
}
