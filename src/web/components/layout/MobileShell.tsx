import { useLocation } from "wouter";
import { Home, LayoutGrid, CalendarDays, User } from "lucide-react";

const tabs = [
  { path: "/", label: "الرئيسية", icon: Home },
  { path: "/browse", label: "تصفّح", icon: LayoutGrid },
  { path: "/bookings", label: "حجوزاتي", icon: CalendarDays },
  { path: "/account", label: "حسابي", icon: User },
];

export default function MobileShell({
  children,
  hideNav = false,
}: {
  children: React.ReactNode;
  hideNav?: boolean;
}) {
  const [location, setLocation] = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location === "/" || location === "/home";
    return location.startsWith(path);
  };

  return (
    <div className="min-h-dvh bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex items-end justify-between px-8 pb-1 flex-shrink-0">
          <span className="text-[13px] font-semibold text-[#2E2A1F]">٩:٤١</span>
          <div className="flex items-center gap-1.5">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <rect x="0" y="6" width="3" height="6" rx="1" fill="#2E2A1F"/>
              <rect x="4.5" y="4" width="3" height="8" rx="1" fill="#2E2A1F"/>
              <rect x="9" y="1.5" width="3" height="10.5" rx="1" fill="#2E2A1F"/>
              <rect x="13" y="0" width="3" height="12" rx="1" fill="#2E2A1F"/>
            </svg>
            <svg width="15" height="12" viewBox="0 0 15 12" fill="none">
              <path d="M7.5 3.5C9.16 3.5 10.68 4.16 11.78 5.28L13 4.06C11.56 2.62 9.62 1.75 7.5 1.75C5.38 1.75 3.44 2.62 2 4.06L3.22 5.28C4.32 4.16 5.84 3.5 7.5 3.5Z" fill="#2E2A1F"/>
              <path d="M7.5 6.5C8.6 6.5 9.6 6.94 10.34 7.66L11.56 6.44C10.5 5.38 9.08 4.75 7.5 4.75C5.92 4.75 4.5 5.38 3.44 6.44L4.66 7.66C5.4 6.94 6.4 6.5 7.5 6.5Z" fill="#2E2A1F"/>
              <circle cx="7.5" cy="10" r="1.5" fill="#2E2A1F"/>
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="#2E2A1F" strokeOpacity="0.35"/>
              <rect x="2" y="2" width="18" height="8" rx="1.5" fill="#2E2A1F"/>
              <path d="M23 4.5V7.5C23.8 7.17 24.5 6.17 24.5 6C24.5 5.83 23.8 4.83 23 4.5Z" fill="#2E2A1F" fillOpacity="0.4"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar" dir="rtl">
          {children}
        </div>

        {/* Bottom Nav */}
        {!hideNav && (
          <div className="flex-shrink-0 bg-white/90 backdrop-blur-xl border-t border-[#E8E5DF]/50">
            <div className="flex items-center justify-around pt-2 pb-6 px-4" dir="rtl">
              {tabs.map((tab) => {
                const active = isActive(tab.path);
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.path}
                    onClick={() => setLocation(tab.path === "/" ? "/home" : tab.path)}
                    className="flex flex-col items-center gap-0.5 min-w-[60px] transition-colors"
                  >
                    <Icon
                      size={21}
                      strokeWidth={active ? 2 : 1.5}
                      className={active ? "text-[#2E2A1F]" : "text-[#B8B0A0]"}
                    />
                    <span
                      className={`text-[10px] ${
                        active ? "font-semibold text-[#2E2A1F]" : "font-medium text-[#B8B0A0]"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
