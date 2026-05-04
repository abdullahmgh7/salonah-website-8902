import { useLocation, useParams } from "wouter";
import { ArrowRight, Star, Check, User } from "lucide-react";
import { salons } from "../data/mock";
import { useBooking } from "../store/booking";

export default function StaffSelectionPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { selectedStaff, setStaff, isAnyStaff, setAnyStaff } = useBooking();

  const salon = salons.find((s) => s.id === params.id);
  if (!salon) return null;

  const handleContinue = () => {
    setLocation(`/salon/${salon.id}/datetime`);
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex-shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4 flex-shrink-0" dir="rtl">
          <button onClick={() => setLocation(`/salon/${salon.id}/services`)} className="w-9 h-9 bg-[#F7F6F3] rounded-full flex items-center justify-center">
            <ArrowRight size={18} className="text-[#2E2A1F]" />
          </button>
          <h1 className="text-[17px] font-bold text-[#2E2A1F]">اختاري الموظفة</h1>
          <div className="w-9" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28" dir="rtl">
          {/* Any Available */}
          <button
            onClick={() => setAnyStaff(true)}
            className={`w-full flex items-center gap-4 bg-white rounded-[18px] p-4 mb-3 border transition-all ${
              isAnyStaff
                ? "border-[#554C2B] ring-1 ring-[#554C2B]/20"
                : "border-[#E8E5DF]/50"
            }`}
          >
            <div className="w-[52px] h-[52px] rounded-full bg-[#F7F6F3] flex items-center justify-center flex-shrink-0">
              <User size={22} className="text-[#8C8473]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[15px] font-semibold text-[#2E2A1F]">أي موظفة متاحة</h3>
              <p className="text-[12px] text-[#8C8473] mt-0.5">سنختار لك أقرب موعد متاح</p>
            </div>
            {isAnyStaff && (
              <div className="w-7 h-7 bg-[#554C2B] rounded-full flex items-center justify-center flex-shrink-0">
                <Check size={14} className="text-white" />
              </div>
            )}
          </button>

          <div className="h-px bg-[#E8E5DF] my-4" />

          {/* Staff List */}
          <div className="flex flex-col gap-2.5">
            {salon.staff.map((staff) => {
              const isSelected = selectedStaff?.id === staff.id && !isAnyStaff;
              return (
                <button
                  key={staff.id}
                  onClick={() => setStaff(staff)}
                  className={`w-full flex items-center gap-4 bg-white rounded-[18px] p-4 border transition-all text-right ${
                    isSelected
                      ? "border-[#554C2B] ring-1 ring-[#554C2B]/20"
                      : "border-[#E8E5DF]/50"
                  }`}
                >
                  <div className="w-[52px] h-[52px] rounded-full overflow-hidden flex-shrink-0 bg-[#F7F6F3]">
                    <img
                      src={staff.photo}
                      alt={staff.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[15px] font-semibold text-[#2E2A1F]">{staff.name}</h3>
                    <p className="text-[12px] text-[#8C8473] mt-0.5">{staff.specialty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star size={11} fill="#554C2B" className="text-[#554C2B]" />
                        <span className="text-[11px] font-medium text-[#2E2A1F]">{staff.rating}</span>
                      </div>
                      <span className="text-[11px] text-[#8C8473]">أقرب موعد: {staff.nextAvailable}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-7 h-7 bg-[#554C2B] rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#E8E5DF]/60 px-5 pt-3 pb-8" dir="rtl">
          <button
            onClick={handleContinue}
            className="w-full bg-[#554C2B] text-white text-[16px] font-semibold py-3.5 rounded-[16px] active:scale-[0.98] transition-transform"
          >
            المتابعة
          </button>
        </div>
      </div>
    </div>
  );
}
