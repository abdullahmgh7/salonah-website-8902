import { useState } from "react";
import { useLocation } from "wouter";
import { X, MapPin, Clock, Calendar, User, ChevronDown, Star, Check } from "lucide-react";
import { useBooking } from "../store/booking";

export default function BookingSheet() {
  const [, setLocation] = useLocation();
  const { salon, service, staff, isAnyStaff, date, time, showSheet, closeSheet, setStaff, setAnyStaff } = useBooking();
  const [showStaffPicker, setShowStaffPicker] = useState(false);

  if (!showSheet || !salon || !service) return null;

  const handleConfirm = () => {
    closeSheet();
    setLocation("/confirmation");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 fade-overlay" onClick={closeSheet} />

      {/* Sheet */}
      <div className="relative w-full sm:w-[390px] bg-white rounded-t-[28px] slide-up max-h-[85vh] overflow-y-auto no-scrollbar" dir="rtl">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 sticky top-0 bg-white rounded-t-[28px] z-10">
          <div className="w-9 h-1 rounded-full bg-[#E8E5DF]" />
        </div>

        <div className="px-5 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[18px] font-bold text-[#2E2A1F]">تأكيد الحجز</h2>
            <button onClick={closeSheet} className="w-8 h-8 rounded-full bg-[#F7F6F3] flex items-center justify-center">
              <X size={16} className="text-[#8C8473]" />
            </button>
          </div>

          {/* Salon */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-[48px] h-[48px] rounded-[14px] overflow-hidden flex-shrink-0">
              <img src={salon.image} alt={salon.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-[#2E2A1F]">{salon.name}</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <MapPin size={12} className="text-[#8C8473]" />
                <span className="text-[12px] text-[#8C8473]">{salon.district}</span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="bg-[#F7F6F3] rounded-[18px] p-4 mb-4 space-y-3.5">
            {/* Service */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <Clock size={14} className="text-[#7A725A]" />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#2E2A1F]">{service.name}</p>
                  <p className="text-[12px] text-[#8C8473]">{service.duration} دقيقة</p>
                </div>
              </div>
              <span className="text-[15px] font-bold text-[#2E2A1F]">{service.price} ر.س</span>
            </div>

            <div className="h-px bg-[#E8E5DF]/60" />

            {/* Date & Time */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Calendar size={14} className="text-[#7A725A]" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-medium text-[#2E2A1F]">{date} · {time}</p>
              </div>
              <button className="text-[12px] text-[#7A725A] font-medium underline underline-offset-2">
                تغيير
              </button>
            </div>

            <div className="h-px bg-[#E8E5DF]/60" />

            {/* Staff */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <User size={14} className="text-[#7A725A]" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] font-medium text-[#2E2A1F]">
                  {isAnyStaff ? "أي موظفة متاحة" : staff?.name}
                </p>
              </div>
              <button
                onClick={() => setShowStaffPicker(!showStaffPicker)}
                className="text-[12px] text-[#7A725A] font-medium underline underline-offset-2"
              >
                تغيير
              </button>
            </div>
          </div>

          {/* Staff Picker (inline) */}
          {showStaffPicker && (
            <div className="mb-4 fade-in">
              <button
                onClick={() => { setAnyStaff(); setShowStaffPicker(false); }}
                className={`w-full flex items-center gap-3 p-3 rounded-[14px] mb-2 transition-all ${
                  isAnyStaff ? "bg-[#2E2A1F]/5 border border-[#2E2A1F]/15" : "bg-white border border-[#E8E5DF]"
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-[#F7F6F3] flex items-center justify-center">
                  <User size={16} className="text-[#8C8473]" />
                </div>
                <span className="text-[14px] text-[#2E2A1F] flex-1 text-right">أي موظفة متاحة</span>
                {isAnyStaff && <Check size={16} className="text-[#2E2A1F]" />}
              </button>
              {salon.staff.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setStaff(s); setShowStaffPicker(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-[14px] mb-2 transition-all ${
                    !isAnyStaff && staff?.id === s.id ? "bg-[#2E2A1F]/5 border border-[#2E2A1F]/15" : "bg-white border border-[#E8E5DF]"
                  }`}
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-[#F7F6F3] flex-shrink-0">
                    <img src={s.photo} alt={s.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-[14px] text-[#2E2A1F]">{s.name}</p>
                    <div className="flex items-center gap-1.5">
                      <Star size={10} fill="#7A725A" className="text-[#7A725A]" />
                      <span className="text-[11px] text-[#8C8473]">{s.rating}</span>
                    </div>
                  </div>
                  {!isAnyStaff && staff?.id === s.id && <Check size={16} className="text-[#2E2A1F]" />}
                </button>
              ))}
            </div>
          )}

          {/* Cancellation */}
          <p className="text-[11px] text-[#8C8473] text-center mb-5 leading-relaxed">
            الإلغاء مجاني قبل ٢٤ ساعة من الموعد
          </p>

          {/* Confirm */}
          <button
            onClick={handleConfirm}
            className="w-full bg-[#2E2A1F] text-white text-[16px] font-semibold py-3.5 rounded-[16px] active:scale-[0.98] transition-transform"
          >
            تأكيد الحجز · {service.price} ر.س
          </button>
        </div>
      </div>
    </div>
  );
}
