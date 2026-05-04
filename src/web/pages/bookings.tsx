import { useState } from "react";
import { useLocation } from "wouter";
import { CalendarDays } from "lucide-react";
import MobileShell from "../components/layout/MobileShell";

const tabs = ["القادمة", "السابقة", "الملغاة"];

export default function BookingsPage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <MobileShell>
      <div className="fade-in">
        <div className="px-5 pt-3 pb-3">
          <h1 className="text-[22px] font-bold text-[#2E2A1F]">حجوزاتي</h1>
        </div>

        {/* Tabs */}
        <div className="px-5 mb-6">
          <div className="flex gap-1 bg-[#F7F6F3] rounded-[14px] p-1">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`flex-1 py-2 text-[13px] font-medium rounded-[12px] transition-all ${
                  activeTab === i
                    ? "bg-white text-[#2E2A1F] shadow-sm"
                    : "text-[#8C8473]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center px-8 pt-16">
          <div className="w-[72px] h-[72px] rounded-full bg-[#F7F6F3] flex items-center justify-center mb-5">
            <CalendarDays size={30} className="text-[#B8B0A0]" strokeWidth={1.4} />
          </div>
          <h2 className="text-[17px] font-bold text-[#2E2A1F] mb-2 text-center">
            لا توجد حجوزات حتى الآن
          </h2>
          <p className="text-[14px] text-[#8C8473] text-center leading-relaxed mb-6">
            ابدئي باستكشاف الصالونات واحجزي موعدك بسهولة
          </p>
          <button
            onClick={() => setLocation("/home")}
            className="bg-[#2E2A1F] text-white text-[14px] font-semibold px-6 py-2.5 rounded-[14px] active:scale-[0.98] transition-transform"
          >
            استكشاف الصالونات
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
