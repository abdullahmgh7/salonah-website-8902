import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { ArrowRight, Share2, Heart, Star, MapPin, Clock } from "lucide-react";
import { salons } from "../data/mock";
import { useBooking } from "../store/booking";

export default function SalonDetailsPage() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { startBooking } = useBooking();

  const salon = salons.find((s) => s.id === params.id);
  if (!salon) return null;

  // Group services by category
  const grouped = salon.services.reduce<Record<string, typeof salon.services>>((acc, sv) => {
    if (!acc[sv.category]) acc[sv.category] = [];
    acc[sv.category].push(sv);
    return acc;
  }, {});

  const categories = Object.keys(grouped);
  const [activeCategory, setActiveCategory] = useState(categories[0] || "");

  const handleBook = (service: typeof salon.services[0]) => {
    startBooking(salon, service);
  };

  return (
    <div className="min-h-dvh sm:min-h-0 sm:h-[844px] bg-[#E8E5DF] flex items-center justify-center p-0 sm:p-4">
      <div className="w-full sm:w-[390px] h-dvh sm:h-[844px] bg-[#FBFAF9] sm:rounded-[44px] sm:shadow-2xl overflow-hidden flex flex-col relative sm:border-[8px] sm:border-[#2E2A1F]/10">
        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar" dir="rtl">
          {/* Hero Image */}
          <div className="relative h-[260px] overflow-hidden">
            <img
              src={salon.image}
              alt={salon.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

            {/* Floating Actions */}
            <div className="absolute top-14 right-4 left-4 flex items-center justify-between">
              <button
                onClick={() => window.history.back()}
                className="w-9 h-9 bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center"
              >
                <ArrowRight size={17} className="text-[#2E2A1F]" />
              </button>
              <div className="flex items-center gap-2">
                <button className="w-9 h-9 bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Share2 size={15} className="text-[#2E2A1F]" />
                </button>
                <button className="w-9 h-9 bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Heart size={15} className="text-[#2E2A1F]" />
                </button>
              </div>
            </div>
          </div>

          {/* Salon Info */}
          <div className="px-5 pt-5 pb-4">
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-[21px] font-bold text-[#2E2A1F]">{salon.name}</h1>
              {salon.tag && (
                <span className="bg-[#554C2B]/10 text-[#554C2B] text-[11px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0 mr-2">
                  {salon.tag}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-2.5">
              <div className="flex items-center gap-1">
                <Star size={13} fill="#7A725A" className="text-[#7A725A]" />
                <span className="text-[13px] font-semibold text-[#2E2A1F]">{salon.rating}</span>
                <span className="text-[12px] text-[#8C8473]">({salon.reviewCount} تقييم)</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1.5 text-[13px] text-[#8C8473]">
                <MapPin size={13} />
                <span>{salon.district}</span>
              </div>
              {salon.isOpen ? (
                <span className="text-[12px] text-green-700 font-medium">مفتوح الآن</span>
              ) : (
                <span className="text-[12px] text-red-500 font-medium">مغلق</span>
              )}
            </div>

            <p className="text-[13px] text-[#8C8473] leading-[1.7]">{salon.description}</p>
          </div>

          {/* Divider */}
          <div className="h-[6px] bg-[#F7F6F3]" />

          {/* Services */}
          <div className="pt-4 pb-6">
            <h2 className="text-[17px] font-bold text-[#2E2A1F] px-5 mb-3">الخدمات</h2>

            {/* Category tabs */}
            {categories.length > 1 && (
              <div className="px-5 mb-4">
                <div className="flex gap-2 overflow-x-auto no-scrollbar" dir="rtl">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium flex-shrink-0 transition-all ${
                        activeCategory === cat
                          ? "bg-[#2E2A1F] text-white"
                          : "bg-[#F7F6F3] text-[#2E2A1F]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Service Cards */}
            <div className="px-5 flex flex-col gap-2.5">
              {(grouped[activeCategory] || []).map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-[18px] p-4 border border-[#E8E5DF]/40"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-semibold text-[#2E2A1F] mb-0.5">{service.name}</h4>
                      {service.description && (
                        <p className="text-[12px] text-[#8C8473] mb-1">{service.description}</p>
                      )}
                    </div>
                    <span className="text-[15px] font-bold text-[#2E2A1F] mr-3 flex-shrink-0">{service.price} ر.س</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[12px] text-[#8C8473]">
                      <span>{service.duration} دقيقة</span>
                      <span className="text-[#7A725A] font-medium">
                        أقرب موعد {service.nearestDate} {service.nearestTime}
                      </span>
                    </div>
                    <button
                      onClick={() => handleBook(service)}
                      className="bg-[#2E2A1F] text-white text-[12px] font-semibold px-4 py-1.5 rounded-[10px] active:scale-[0.97] transition-transform"
                    >
                      احجزي
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
