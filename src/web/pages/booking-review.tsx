import { useLocation, useParams } from "wouter";
import { ArrowRight, MapPin, Clock, Calendar, User, Scissors, AlertCircle } from "lucide-react";
import { salons } from "../data/mock";
import { useBooking } from "../store/booking";

export default function BookingReviewPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { salon: bookingSalon, selectedServices, selectedStaff, isAnyStaff, selectedDate, selectedTime, totalPrice, totalDuration } = useBooking();

  const salon = salons.find((s) => s.id === params.id) || bookingSalon;
  if (!salon) return null;

  const handleConfirm = () => {
    setLocation("/confirmation");
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex-shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4 flex-shrink-0" dir="rtl">
          <button onClick={() => setLocation(`/salon/${params.id}/datetime`)} className="w-9 h-9 bg-[#F7F6F3] rounded-full flex items-center justify-center">
            <ArrowRight size={18} className="text-[#2E2A1F]" />
          </button>
          <h1 className="text-[17px] font-bold text-[#2E2A1F]">مراجعة الحجز</h1>
          <div className="w-9" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-32" dir="rtl">
          {/* Salon Card */}
          <div className="bg-white rounded-[20px] p-4 border border-[#E8E5DF]/50 mb-4">
            <div className="flex gap-3 mb-3">
              <div className="w-[56px] h-[56px] rounded-[14px] overflow-hidden flex-shrink-0 bg-[#F7F6F3]">
                <img src={salon.image} alt={salon.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-[#2E2A1F]">{salon.name}</h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <MapPin size={13} className="text-[#8C8473]" />
                  <span className="text-[13px] text-[#8C8473]">{salon.district}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="bg-white rounded-[20px] p-4 border border-[#E8E5DF]/50 mb-4">
            <h3 className="text-[15px] font-semibold text-[#2E2A1F] mb-4">تفاصيل الحجز</h3>

            {/* Services */}
            <div className="flex items-start gap-3 mb-4">
              <Scissors size={16} className="text-[#8C8473] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <span className="text-[12px] text-[#8C8473]">الخدمات</span>
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex items-center justify-between mt-1">
                    <span className="text-[14px] text-[#2E2A1F]">{s.name}</span>
                    <span className="text-[13px] text-[#8C8473]">{s.price} ر.س</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-[#F2F0ED] my-3" />

            {/* Staff */}
            <div className="flex items-center gap-3 mb-4">
              <User size={16} className="text-[#8C8473] flex-shrink-0" />
              <div>
                <span className="text-[12px] text-[#8C8473]">الموظفة</span>
                <p className="text-[14px] text-[#2E2A1F] mt-0.5">
                  {isAnyStaff ? "أي موظفة متاحة" : selectedStaff?.name}
                </p>
              </div>
            </div>

            <div className="h-px bg-[#F2F0ED] my-3" />

            {/* Date */}
            <div className="flex items-center gap-3 mb-4">
              <Calendar size={16} className="text-[#8C8473] flex-shrink-0" />
              <div>
                <span className="text-[12px] text-[#8C8473]">التاريخ والوقت</span>
                <p className="text-[14px] text-[#2E2A1F] mt-0.5">
                  {selectedDate} · {selectedTime}
                </p>
              </div>
            </div>

            <div className="h-px bg-[#F2F0ED] my-3" />

            {/* Duration */}
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-[#8C8473] flex-shrink-0" />
              <div>
                <span className="text-[12px] text-[#8C8473]">المدة</span>
                <p className="text-[14px] text-[#2E2A1F] mt-0.5">{totalDuration} دقيقة</p>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-white rounded-[20px] p-4 border border-[#E8E5DF]/50 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-semibold text-[#2E2A1F]">المجموع</span>
              <span className="text-[18px] font-bold text-[#2E2A1F]">{totalPrice} ر.س</span>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="flex items-start gap-2.5 bg-[#F7F6F3] rounded-[16px] p-3.5">
            <AlertCircle size={16} className="text-[#8C8473] mt-0.5 flex-shrink-0" />
            <p className="text-[12px] text-[#8C8473] leading-relaxed">
              يمكنك إلغاء الحجز مجانًا قبل ٢٤ ساعة من الموعد. الإلغاء بعد ذلك قد يتضمن رسومًا.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#E8E5DF]/60 px-5 pt-3 pb-8" dir="rtl">
          <button
            onClick={handleConfirm}
            className="w-full bg-[#554C2B] text-white text-[16px] font-semibold py-3.5 rounded-[16px] active:scale-[0.98] transition-transform"
          >
            تأكيد الحجز
          </button>
        </div>
      </div>
    </div>
  );
}
