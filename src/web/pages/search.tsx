import { useState } from "react";
import { useLocation } from "wouter";
import { Search as SearchIcon, Star, SlidersHorizontal, X, Heart } from "lucide-react";
import MobileShell from "../components/layout/MobileShell";
import { salons } from "../data/mock";

const filters = ["الخدمة", "السعر", "التقييم", "المسافة", "متاح اليوم"];

export default function SearchPage() {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filtered = query
    ? salons.filter(
        (s) =>
          s.name.includes(query) ||
          s.district.includes(query) ||
          s.type.includes(query)
      )
    : salons;

  return (
    <MobileShell>
      <div className="fade-in">
        {/* Search Header */}
        <div className="px-5 pt-3 pb-3 sticky top-0 bg-[#FBFAF9] z-10">
          <div className="flex items-center gap-3 bg-[#F7F6F3] rounded-[16px] px-4 py-3 border border-[#E8E5DF]/50">
            <SearchIcon size={18} className="text-[#8C8473] flex-shrink-0" />
            <input
              type="text"
              placeholder="ابحثي عن صالون أو خدمة"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-[15px] text-[#2E2A1F] placeholder-[#8C8473] outline-none"
              dir="rtl"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={16} className="text-[#8C8473]" />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1" dir="rtl">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8E5DF] bg-white text-[12px] text-[#2E2A1F] flex-shrink-0">
              <SlidersHorizontal size={13} />
              تصفية
            </button>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] flex-shrink-0 transition-colors ${
                  activeFilter === f
                    ? "bg-[#554C2B] text-white"
                    : "bg-white border border-[#E8E5DF] text-[#2E2A1F]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="px-5 py-2">
          <span className="text-[13px] text-[#8C8473]">{filtered.length} صالون</span>
        </div>

        {/* Results */}
        <div className="px-5 flex flex-col gap-3 pb-6">
          {filtered.map((salon) => (
            <button
              key={salon.id}
              onClick={() => setLocation(`/salon/${salon.id}`)}
              className="bg-white rounded-[20px] overflow-hidden border border-[#E8E5DF]/40 shadow-sm text-right active:scale-[0.99] transition-transform"
            >
              <div className="relative h-[170px] overflow-hidden">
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
                  <Heart size={15} className="text-[#8C8473]" strokeWidth={1.8} />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1.5">
                  <h3 className="text-[16px] font-bold text-[#2E2A1F]">{salon.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star size={13} fill="#554C2B" className="text-[#554C2B]" />
                    <span className="text-[13px] font-semibold text-[#2E2A1F]">{salon.rating}</span>
                    <span className="text-[11px] text-[#8C8473]">({salon.reviewCount})</span>
                  </div>
                </div>
                <p className="text-[13px] text-[#8C8473] mb-1">{salon.district} · {salon.type}</p>
                <div className="flex items-center gap-2">
                  {salon.isOpen ? (
                    <span className="text-[12px] text-green-700 font-medium">مفتوح الآن</span>
                  ) : (
                    <span className="text-[12px] text-red-500 font-medium">مغلق</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
