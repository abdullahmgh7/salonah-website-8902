import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Splash() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setLocation("/home"), 1800);
    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-dvh sm:h-[844px] bg-[#FBFAF9] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 scale-in">
        <div className="w-[72px] h-[72px] rounded-[22px] bg-[#2E2A1F] flex items-center justify-center">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 5C14.5 5 11 7 9 10.5C7 14 7 18 9 22C11 26 14.5 29.5 18 31.5C21.5 29.5 25 26 27 22C29 18 29 14 27 10.5C25 7 21.5 5 18 5Z" stroke="white" strokeWidth="1.8" fill="none"/>
            <circle cx="18" cy="16" r="3.5" fill="white" opacity="0.85"/>
            <path d="M14.5 22C15.5 20 17 19 18 19C19 19 20.5 20 21.5 22" stroke="white" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
        <h1 className="text-[26px] font-bold text-[#2E2A1F] tracking-tight" style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
          صالونه
        </h1>
      </div>
    </div>
  );
}
