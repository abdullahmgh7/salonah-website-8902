import { useLocation } from "wouter";
import {
  User,
  Heart,
  Wallet,
  Bell,
  Globe,
  HelpCircle,
  FileText,
  LogOut,
  ChevronLeft,
  CalendarDays,
} from "lucide-react";
import MobileShell from "../components/layout/MobileShell";

const menuGroups = [
  {
    title: "الحساب",
    items: [
      { icon: User, label: "الملف الشخصي" },
      { icon: CalendarDays, label: "حجوزاتي", path: "/bookings" },
      { icon: Heart, label: "المفضلة" },
    ],
  },
  {
    title: "الدفع",
    items: [
      { icon: Wallet, label: "الدفع والمحفظة" },
    ],
  },
  {
    title: "الإعدادات",
    items: [
      { icon: Bell, label: "الإشعارات" },
      { icon: Globe, label: "اللغة" },
    ],
  },
  {
    title: "الدعم",
    items: [
      { icon: HelpCircle, label: "المساعدة" },
      { icon: FileText, label: "الشروط والأحكام" },
    ],
  },
];

export default function AccountPage() {
  const [, setLocation] = useLocation();

  return (
    <MobileShell>
      <div className="fade-in">
        <div className="px-5 pt-3 pb-5">
          <h1 className="text-[22px] font-bold text-[#2E2A1F] mb-5">حسابي</h1>

          {/* Profile */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-[52px] h-[52px] rounded-full bg-[#2E2A1F] flex items-center justify-center text-white text-[18px] font-bold flex-shrink-0">
              ن
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-[#2E2A1F]">نورة الأحمد</h2>
              <p className="text-[13px] text-[#8C8473]">٠٥٠ ••• •••٢</p>
            </div>
          </div>

          {/* Wallet Card */}
          <div className="bg-[#2E2A1F] rounded-[18px] p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-white/50 mb-0.5">رصيد المحفظة</p>
                <p className="text-[22px] font-bold">٢٥٠ ر.س</p>
              </div>
              <button className="bg-white/12 text-[12px] font-medium px-4 py-2 rounded-[11px] text-white/90">
                عرض المحفظة
              </button>
            </div>
          </div>
        </div>

        {/* Menu Groups */}
        <div className="px-5 pb-6 flex flex-col gap-5">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="text-[11px] font-semibold text-[#8C8473] mb-2 px-1">{group.title}</p>
              <div className="bg-white rounded-[18px] border border-[#E8E5DF]/50 overflow-hidden">
                {group.items.map((item, ii) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => item.path && setLocation(item.path)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-right active:bg-[#F7F6F3] transition-colors ${
                        ii < group.items.length - 1 ? "border-b border-[#F2F0ED]" : ""
                      }`}
                    >
                      <Icon size={17} className="text-[#8C8473]" strokeWidth={1.5} />
                      <span className="flex-1 text-[14px] text-[#2E2A1F]">{item.label}</span>
                      <ChevronLeft size={15} className="text-[#D0CCC4]" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Logout */}
          <button className="w-full bg-white rounded-[18px] border border-[#E8E5DF]/50 flex items-center gap-3 px-4 py-3 text-right active:bg-red-50 transition-colors">
            <LogOut size={17} className="text-red-400" strokeWidth={1.5} />
            <span className="flex-1 text-[14px] text-red-500/80">تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
