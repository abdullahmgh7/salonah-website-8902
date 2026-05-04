import { useLocation, useParams } from "wouter";
import { ArrowRight } from "lucide-react";
import { availableDates, availableTimes } from "../data/mock";
import { useBooking } from "../store/booking";

export default function DateTimeSelectionPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { selectedDate, selectedTime, setDate, setTime, selectedServices, totalPrice, totalDuration } = useBooking();

  const handleContinue = () => {
    if (selectedDate && selectedTime) {
      setLocation(`/salon/${params.id}/review`);
    }
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex-shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4 flex-shrink-0" dir="rtl">
          <button onClick={() => setLocation(`/salon/${params.id}/staff`)} className="w-9 h-9 bg-[#F7F6F3] rounded-full flex items-center justify-center">
            <ArrowRight size={18} className="text-[#2E2A1F]" />
          </button>
          <h1 className="text-[17px] font-bold text-[#2E2A1F]">اختاري الموعد</h1>
          <div className="w-9" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-32" dir="rtl">
          {/* Service Summary */}
          <div className="mx-5 mb-5 bg-white rounded-[16px] p-4 border border-[#E8E5DF]/50">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[13px] text-[#8C8473]">
                  {selectedServices.length} {selectedServices.length === 1 ? "خدمة" : "خدمات"}
                </span>
                <span className="text-[13px] text-[#8C8473] mx-1.5">·</span>
                <span className="text-[13px] text-[#8C8473]">{totalDuration} دقيقة</span>
              </div>
              <span className="text-[15px] font-bold text-[#2E2A1F]">{totalPrice} ر.س</span>
            </div>
          </div>

          {/* Date Selector */}
          <div className="px-5 mb-5">
            <h3 className="text-[15px] font-semibold text-[#2E2A1F] mb-3">التاريخ</h3>
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1" dir="rtl">
              {availableDates.map((d) => {
                const isSelected = selectedDate === d.full;
                return (
                  <button
                    key={d.full}
                    onClick={() => setDate(d.full)}
                    className={`flex flex-col items-center min-w-[62px] py-3 px-2 rounded-[16px] transition-all ${
                      isSelected
                        ? "bg-[#554C2B] text-white"
                        : "bg-white border border-[#E8E5DF]/50 text-[#2E2A1F]"
                    }`}
                  >
                    <span className={`text-[11px] mb-1 ${isSelected ? "text-white/70" : "text-[#8C8473]"}`}>
                      {d.day}
                    </span>
                    <span className={`text-[20px] font-bold ${isSelected ? "text-white" : "text-[#2E2A1F]"}`}>
                      {d.date}
                    </span>
                    <span className={`text-[11px] ${isSelected ? "text-white/70" : "text-[#8C8473]"}`}>
                      {d.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selector */}
          <div className="px-5">
            <h3 className="text-[15px] font-semibold text-[#2E2A1F] mb-3">الوقت</h3>
            <div className="grid grid-cols-3 gap-2.5">
              {availableTimes.map((t) => {
                const isSelected = selectedTime === t.time;
                return (
                  <button
                    key={t.time}
                    onClick={() => t.available && setTime(t.time)}
                    disabled={!t.available}
                    className={`py-3 px-2 rounded-[14px] text-[14px] font-medium transition-all ${
                      isSelected
                        ? "bg-[#554C2B] text-white"
                        : t.available
                        ? "bg-white border border-[#E8E5DF]/50 text-[#2E2A1F] active:bg-[#F7F6F3]"
                        : "bg-[#F7F6F3] text-[#C8C2B8] cursor-not-allowed"
                    }`}
                  >
                    {t.time}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#E8E5DF]/60 px-5 pt-3 pb-8" dir="rtl">
          <button
            onClick={handleContinue}
            disabled={!selectedDate || !selectedTime}
            className={`w-full text-[16px] font-semibold py-3.5 rounded-[16px] transition-all ${
              selectedDate && selectedTime
                ? "bg-[#554C2B] text-white active:scale-[0.98]"
                : "bg-[#E8E5DF] text-[#B8B0A0] cursor-not-allowed"
            }`}
          >
            المتابعة
          </button>
        </div>
      </div>
    </div>
  );
}
