import { useLocation, useParams } from "wouter";
import { ArrowRight, Check, Plus } from "lucide-react";
import { salons } from "../data/mock";
import { useBooking } from "../store/booking";

export default function ServiceSelectionPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { selectedServices, toggleService, totalPrice, totalDuration } = useBooking();

  const salon = salons.find((s) => s.id === params.id);
  if (!salon) return null;

  const handleContinue = () => {
    if (selectedServices.length > 0) {
      setLocation(`/salon/${salon.id}/staff`);
    }
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Status bar */}
        <div className="h-[54px] flex-shrink-0" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-4 flex-shrink-0" dir="rtl">
          <button onClick={() => setLocation(`/salon/${salon.id}`)} className="w-9 h-9 bg-[#F7F6F3] rounded-full flex items-center justify-center">
            <ArrowRight size={18} className="text-[#2E2A1F]" />
          </button>
          <h1 className="text-[17px] font-bold text-[#2E2A1F]">اختاري الخدمة</h1>
          <div className="w-9" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-32" dir="rtl">
          {salon.services.map((cat) => (
            <div key={cat.id} className="mb-5">
              <h3 className="text-[14px] font-semibold text-[#554C2B] mb-3">{cat.name}</h3>
              <div className="flex flex-col gap-2.5">
                {cat.services.map((service) => {
                  const isSelected = selectedServices.some((s) => s.id === service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service)}
                      className={`bg-white rounded-[16px] p-4 border transition-all text-right ${
                        isSelected
                          ? "border-[#554C2B] ring-1 ring-[#554C2B]/20"
                          : "border-[#E8E5DF]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="text-[15px] font-semibold text-[#2E2A1F] mb-0.5">
                            {service.name}
                          </h4>
                          {service.description && (
                            <p className="text-[12px] text-[#8C8473] mb-1">{service.description}</p>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-[12px] text-[#8C8473]">{service.duration} دقيقة</span>
                            <span className="text-[12px] text-[#8C8473]">·</span>
                            <span className="text-[14px] font-bold text-[#2E2A1F]">{service.price} ر.س</span>
                          </div>
                        </div>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-3 transition-colors ${
                            isSelected
                              ? "bg-[#554C2B]"
                              : "bg-[#F7F6F3] border border-[#E8E5DF]"
                          }`}
                        >
                          {isSelected ? (
                            <Check size={16} className="text-white" />
                          ) : (
                            <Plus size={16} className="text-[#8C8473]" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        {selectedServices.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#E8E5DF]/60 px-5 pt-3 pb-8" dir="rtl">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[13px] text-[#8C8473]">
                  {selectedServices.length} {selectedServices.length === 1 ? "خدمة" : "خدمات"}
                </span>
                <span className="text-[13px] text-[#8C8473] mx-2">·</span>
                <span className="text-[13px] text-[#8C8473]">{totalDuration} دقيقة</span>
              </div>
              <span className="text-[17px] font-bold text-[#2E2A1F]">{totalPrice} ر.س</span>
            </div>
            <button
              onClick={handleContinue}
              className="w-full bg-[#554C2B] text-white text-[16px] font-semibold py-3.5 rounded-[16px] active:scale-[0.98] transition-transform"
            >
              المتابعة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
