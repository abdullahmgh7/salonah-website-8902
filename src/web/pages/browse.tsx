import { useState } from "react";
import { useLocation } from "wouter";
import { Search, Star, Clock, Heart, MapPin, SlidersHorizontal } from "lucide-react";
import MobileShell from "../components/layout/MobileShell";
import { salons, serviceCategories } from "../data/mock";

const browseCategories = [{ id: "all", name: "الكل" }, ...serviceCategories];
const sortFilters = ["الأقرب", "الأعلى تقييمًا", "متاح اليوم", "عروض"];

export default function BrowsePage() {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [activeSort, setActiveSort] = useState<string | null>(null);

  const filtered = salons.filter((s) => {
    const matchesQuery = !query || s.name.includes(query) || s.district.includes(query);
    const matchesCat =
      activeCategory === "الكل" ||
      s.services.some((sv) => sv.category === activeCategory);
    return matchesQuery && matchesCat;
  });

  return (
    <MobileShell>
      <div className="fade-in">
        {/* Header */}
        <div className="px-5 pt-3 pb-2">
          <h1 className="text-[22px] font-bold text-[#2E2A1F] mb-4">تصفّح الصالونات</h1>

          {/* Search */}
          <div className="flex items-center gap-3 bg-[#F7F6F3] rounded-[16px] px-4 py-3 border border-[#E8E5DF]/40">
            <Search size={17} className="text-[#8C8473] flex-shrink-0" />
            <input
              type="text"
              placeholder="ابحثي عن صالون أو خدمة"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-[14px] text-[#2E2A1F] placeholder-[#B8B0A0] outline-none"
              dir="rtl"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="px-5 py-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" dir="rtl">
            {browseCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium flex-shrink-0 transition-all ${
                  activeCategory === cat.name
                    ? "bg-[#2E2A1F] text-white"
                    : "bg-white border border-[#E8E5DF] text-[#2E2A1F]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Filters */}
        <div className="px-5 pb-3">
          <div className="flex gap-2 overflow-x-auto no-scrollbar" dir="rtl">
            {sortFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveSort(activeSort === f ? null : f)}
                className={`px-3 py-1 rounded-full text-[11px] font-medium flex-shrink-0 transition-all ${
                  activeSort === f
                    ? "bg-[#554C2B]/10 text-[#554C2B] border border-[#554C2B]/20"
                    : "bg-[#F7F6F3] text-[#8C8473]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="px-5 pb-1 mb-1">
          <span className="text-[12px] text-[#8C8473]">{filtered.length} صالون</span>
        </div>

        <div className="px-5 flex flex-col gap-3 pb-6">
          {filtered.map((salon) => (
            <button
              key={salon.id}
              onClick={() => setLocation(`/salon/${salon.id}`)}
              className="bg-white rounded-[20px] overflow-hidden border border-[#E8E5DF]/40 text-right active:scale-[0.99] transition-transform"
            >
              <div className="relative h-[160px] overflow-hidden">
                <img
                  src={salon.image}
                  alt={salon.name}
                  className="w-full h-full object-cover"
                />
                {salon.tag && (
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[10px] font-semibold text-[#554C2B] px-2.5 py-1 rounded-full">
                    {salon.tag}
                  </span>
                )}
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-3 left-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <Heart size={14} className="text-[#8C8473]" strokeWidth={1.7} />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-[16px] font-bold text-[#2E2A1F]">{salon.name}</h3>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star size={12} fill="#7A725A" className="text-[#7A725A]" />
                    <span className="text-[13px] font-semibold text-[#2E2A1F]">{salon.rating}</span>
                    <span className="text-[11px] text-[#8C8473]">({salon.reviewCount})</span>
                  </div>
                </div>
                <p className="text-[13px] text-[#8C8473] mb-2">{salon.district} · {salon.type}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {salon.nearestTime && (
                      <div className="flex items-center gap-1 text-[12px] text-[#7A725A]">
                        <Clock size={12} />
                        <span>أقرب موعد {salon.nearestTime}</span>
                      </div>
                    )}
                  </div>
                  {salon.startingPrice && (
                    <span className="text-[12px] text-[#8C8473]">من {salon.startingPrice} ر.س</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Map entry */}
        <div className="px-5 pb-6">
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-[14px] border border-[#E8E5DF] text-[13px] font-medium text-[#7A725A]">
            <MapPin size={15} />
            عرض على الخريطة
          </button>
        </div>
      </div>
    </MobileShell>
  );
}
