import { useState } from "react";
import { useLocation } from "wouter";
import { MapPin, Star, Clock, ChevronLeft, Zap, Award, BadgePercent } from "lucide-react";
import MobileShell from "../components/layout/MobileShell";
import { serviceCategories, timePrefOptions, getRecommendations, type RecommendedAppointment } from "../data/mock";
import { useBooking } from "../store/booking";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const { startBooking } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTimePref, setSelectedTimePref] = useState("nearest");
  const [recommendations, setRecommendations] = useState<RecommendedAppointment[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleCategorySelect = (catName: string) => {
    setSelectedCategory(catName);
    setShowResults(false);
  };

  const handleShowAppointments = () => {
    if (!selectedCategory) return;
    const recs = getRecommendations(selectedCategory);
    setRecommendations(recs);
    setShowResults(true);
  };

  const handleBookRecommendation = (rec: RecommendedAppointment) => {
    startBooking(rec.salon, rec.service);
  };

  const labelIcon = (type: string) => {
    switch (type) {
      case "nearest": return <Zap size={12} />;
      case "topRated": return <Award size={12} />;
      case "bestPrice": return <BadgePercent size={12} />;
      default: return null;
    }
  };

  return (
    <MobileShell>
      <div className="fade-in">
        {/* Header */}
        <div className="px-5 pt-3 pb-1">
          <div className="flex items-center gap-1.5 mb-3">
            <MapPin size={13} className="text-[#8C8473]" />
            <span className="text-[13px] text-[#8C8473]">الرياض</span>
          </div>
          <h1 className="text-[22px] font-bold text-[#2E2A1F] leading-snug">
            أهلًا، وش ودك تحجزين اليوم؟
          </h1>
          <button
            onClick={() => setLocation("/browse")}
            className="text-[13px] text-[#7A725A] mt-2 mb-4 inline-block"
          >
            تبحثين عن صالون معيّن؟ <span className="underline underline-offset-2">تصفّحي الصالونات</span>
          </button>
        </div>

        {/* Quick Booking Card */}
        <div className="mx-5 bg-white rounded-[22px] border border-[#E8E5DF]/50 overflow-hidden shadow-sm">
          <div className="p-5 pb-4">
            <h2 className="text-[16px] font-bold text-[#2E2A1F] mb-1">
              احجزي أسرع موعد مناسب لك
            </h2>
            <p className="text-[13px] text-[#8C8473] leading-relaxed">
              اختاري الخدمة، ونرشّح لك أفضل المواعيد المتاحة
            </p>
          </div>

          {/* Service Categories */}
          <div className="px-5 pb-4">
            <p className="text-[12px] font-medium text-[#8C8473] mb-2.5">الخدمة</p>
            <div className="flex flex-wrap gap-2">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.name)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                    selectedCategory === cat.name
                      ? "bg-[#2E2A1F] text-white"
                      : "bg-[#F7F6F3] text-[#2E2A1F] active:bg-[#F2F0ED]"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Time Preference */}
          {selectedCategory && (
            <div className="px-5 pb-4 fade-in">
              <p className="text-[12px] font-medium text-[#8C8473] mb-2.5">متى؟</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {timePrefOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedTimePref(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium flex-shrink-0 transition-all ${
                      selectedTimePref === opt.id
                        ? "bg-[#2E2A1F] text-white"
                        : "bg-[#F7F6F3] text-[#2E2A1F]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          {selectedCategory && (
            <div className="px-5 pb-5 fade-in">
              <button
                onClick={handleShowAppointments}
                className="w-full bg-[#2E2A1F] text-white text-[15px] font-semibold py-3 rounded-[14px] active:scale-[0.98] transition-transform"
              >
                اعرضي المواعيد
              </button>
            </div>
          )}
        </div>

        {/* Recommended Appointments */}
        {showResults && recommendations.length > 0 && (
          <div className="px-5 mt-6 pb-6">
            <h3 className="text-[16px] font-bold text-[#2E2A1F] mb-3.5">مواعيد مقترحة</h3>
            <div className="flex flex-col gap-3 stagger-children">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white rounded-[20px] border border-[#E8E5DF]/50 p-4 shadow-sm"
                >
                  {/* Label */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                      rec.labelType === "nearest"
                        ? "bg-[#554C2B]/10 text-[#554C2B]"
                        : rec.labelType === "topRated"
                        ? "bg-amber-500/10 text-amber-700"
                        : "bg-emerald-500/10 text-emerald-700"
                    }`}>
                      {labelIcon(rec.labelType)}
                      {rec.label}
                    </span>
                  </div>

                  {/* Salon Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-[44px] h-[44px] rounded-[12px] overflow-hidden flex-shrink-0">
                      <img src={rec.salon.image} alt={rec.salon.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[14px] font-semibold text-[#2E2A1F] truncate">{rec.salon.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex items-center gap-0.5">
                          <Star size={11} fill="#7A725A" className="text-[#7A725A]" />
                          <span className="text-[11px] font-medium text-[#2E2A1F]">{rec.salon.rating}</span>
                        </div>
                        <span className="text-[11px] text-[#8C8473]">{rec.salon.district}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex items-center gap-4 text-[12px] text-[#8C8473] mb-3.5">
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{rec.service.duration} دقيقة</span>
                    </div>
                    <span>{rec.service.nearestDate} · {rec.service.nearestTime}</span>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-bold text-[#2E2A1F]">{rec.service.price} ر.س</span>
                    <button
                      onClick={() => handleBookRecommendation(rec)}
                      className="bg-[#2E2A1F] text-white text-[13px] font-semibold px-5 py-2 rounded-[12px] active:scale-[0.97] transition-transform"
                    >
                      احجزي
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showResults && recommendations.length === 0 && (
          <div className="px-5 mt-8 text-center fade-in">
            <p className="text-[14px] text-[#8C8473]">لا توجد مواعيد متاحة حاليًا لهذه الخدمة</p>
          </div>
        )}
      </div>
    </MobileShell>
  );
}
