import { useLocation } from "wouter";
import { CheckCircle2, CalendarDays, Clock, MapPin } from "lucide-react";
import { useBooking } from "../store/booking";

export default function ConfirmationPage() {
  const [, setLocation] = useLocation();
  const { salon, service, date, time, isAnyStaff, staff, reset } = useBooking();

  const handleGoHome = () => {
    reset();
    setLocation("/home");
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex-shrink-0" />

        {/* Content */}
        <div className="flex-1 flex flex-col items-center px-6 pt-16" dir="rtl">
          <div className="scale-in mb-6">
            <div className="w-[72px] h-[72px] rounded-full bg-[#2E2A1F]/8 flex items-center justify-center">
              <CheckCircle2 size={40} className="text-[#2E2A1F]" strokeWidth={1.4} />
            </div>
          </div>

          <h1 className="text-[22px] font-bold text-[#2E2A1F] mb-1.5 fade-in">تم تأكيد حجزك</h1>
          <p className="text-[14px] text-[#8C8473] mb-8 fade-in">سيصلك تذكير قبل موعدك</p>

          {/* Booking Card */}
          {salon && service && (
            <div className="w-full bg-white rounded-[20px] p-5 border border-[#E8E5DF]/50 mb-8 fade-in">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#F2F0ED]">
                <div className="w-[44px] h-[44px] rounded-[13px] overflow-hidden flex-shrink-0">
                  <img src={salon.image} alt={salon.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#2E2A1F]">{salon.name}</h3>
                  <p className="text-[12px] text-[#8C8473]">{salon.district}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <CalendarDays size={15} className="text-[#8C8473]" />
                  <span className="text-[14px] text-[#2E2A1F]">{date} · {time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-[#8C8473]" />
                  <span className="text-[14px] text-[#2E2A1F]">{service.name} · {service.duration} دقيقة</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3.5 mt-3.5 border-t border-[#F2F0ED]">
                <span className="text-[12px] text-[#8C8473]">
                  {isAnyStaff ? "أي موظفة متاحة" : staff?.name}
                </span>
                <span className="text-[17px] font-bold text-[#2E2A1F]">{service.price} ر.س</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="w-full flex flex-col gap-3 fade-in">
            <button
              onClick={() => setLocation("/bookings")}
              className="w-full bg-[#2E2A1F] text-white text-[15px] font-semibold py-3.5 rounded-[16px] active:scale-[0.98] transition-transform"
            >
              عرض الحجز
            </button>
            <button
              onClick={handleGoHome}
              className="w-full bg-white text-[#2E2A1F] text-[15px] font-semibold py-3.5 rounded-[16px] border border-[#E8E5DF] active:scale-[0.98] transition-transform"
            >
              العودة للرئيسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
