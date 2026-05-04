export interface Salon {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  district: string;
  type: string;
  isOpen: boolean;
  tag?: string;
  description: string;
  services: ServiceItem[];
  staff: StaffMember[];
  startingPrice?: number;
  nearestTime?: string;
}

export interface ServiceItem {
  id: string;
  category: string;
  name: string;
  description?: string;
  price: number;
  duration: number;
  nearestTime: string;
  nearestDate: string;
}

export interface StaffMember {
  id: string;
  name: string;
  photo: string;
  specialty: string;
  rating: number;
  nextAvailable: string;
}

export interface RecommendedAppointment {
  id: string;
  salon: Salon;
  service: ServiceItem;
  label: string;
  labelType: "nearest" | "topRated" | "bestPrice";
}

export const salons: Salon[] = [
  {
    id: "1",
    name: "صالون لافندر",
    image: "/images/salon-1.jpg",
    rating: 4.8,
    reviewCount: 324,
    district: "حي العليا",
    type: "صالون نسائي",
    isOpen: true,
    tag: "مميز",
    startingPrice: 120,
    nearestTime: "١٠:٠٠ ص",
    description: "صالون متخصص في العناية بالشعر والبشرة بأحدث التقنيات وأجود المنتجات العالمية.",
    services: [
      { id: "s1", category: "شعر", name: "قص شعر", description: "قص وتصفيف احترافي", price: 150, duration: 45, nearestTime: "١٠:٠٠ ص", nearestDate: "اليوم" },
      { id: "s2", category: "شعر", name: "صبغة شعر كاملة", description: "صبغة بمنتجات عالمية", price: 350, duration: 90, nearestTime: "١١:٣٠ ص", nearestDate: "اليوم" },
      { id: "s3", category: "شعر", name: "بروتين معالج", description: "علاج بروتين برازيلي", price: 800, duration: 120, nearestTime: "٢:٠٠ م", nearestDate: "بكرة" },
      { id: "s4", category: "شعر", name: "تسريحة سهرة", price: 250, duration: 60, nearestTime: "٣:٠٠ م", nearestDate: "اليوم" },
      { id: "s5", category: "أظافر", name: "مناكير جل", price: 120, duration: 45, nearestTime: "١٠:٣٠ ص", nearestDate: "اليوم" },
      { id: "s6", category: "أظافر", name: "بداكير سبا", price: 100, duration: 40, nearestTime: "١:٠٠ م", nearestDate: "اليوم" },
      { id: "s7", category: "عناية بالبشرة", name: "تنظيف بشرة عميق", price: 250, duration: 60, nearestTime: "١١:٠٠ ص", nearestDate: "بكرة" },
      { id: "s8", category: "عناية بالبشرة", name: "جلسة هايدرافيشل", price: 450, duration: 45, nearestTime: "٤:٠٠ م", nearestDate: "اليوم" },
    ],
    staff: [
      { id: "st1", name: "نورة العتيبي", photo: "/images/staff-1.jpg", specialty: "شعر وصبغات", rating: 4.9, nextAvailable: "١٠:٠٠ ص" },
      { id: "st2", name: "سارة المالكي", photo: "/images/staff-2.jpg", specialty: "عناية بالبشرة", rating: 4.7, nextAvailable: "١١:٣٠ ص" },
      { id: "st3", name: "ريم الحربي", photo: "/images/staff-3.jpg", specialty: "أظافر", rating: 4.8, nextAvailable: "٢:٠٠ م" },
    ],
  },
  {
    id: "2",
    name: "بيوتي لاونج",
    image: "/images/salon-2.jpg",
    rating: 4.6,
    reviewCount: 187,
    district: "حي النرجس",
    type: "صالون نسائي",
    isOpen: true,
    tag: "عروض",
    startingPrice: 100,
    nearestTime: "٩:٠٠ ص",
    description: "صالون عصري يقدم أفضل خدمات التجميل والعناية بأسعار مناسبة.",
    services: [
      { id: "s1", category: "شعر", name: "قص وتصفيف", price: 120, duration: 40, nearestTime: "٩:٠٠ ص", nearestDate: "اليوم" },
      { id: "s2", category: "شعر", name: "صبغة هايلايت", price: 400, duration: 100, nearestTime: "١٢:٠٠ م", nearestDate: "اليوم" },
      { id: "s3", category: "أظافر", name: "مناكير وبداكير", price: 200, duration: 75, nearestTime: "١٠:٠٠ ص", nearestDate: "اليوم" },
      { id: "s4", category: "حواجب ورموش", name: "تشكيل حواجب", price: 60, duration: 20, nearestTime: "٩:٣٠ ص", nearestDate: "اليوم" },
    ],
    staff: [
      { id: "st1", name: "هند القحطاني", photo: "/images/staff-1.jpg", specialty: "شعر", rating: 4.6, nextAvailable: "٩:٠٠ ص" },
      { id: "st2", name: "مها الزهراني", photo: "/images/staff-3.jpg", specialty: "أظافر", rating: 4.5, nextAvailable: "١٠:٠٠ ص" },
    ],
  },
  {
    id: "3",
    name: "ذا سبا",
    image: "/images/salon-3.jpg",
    rating: 4.9,
    reviewCount: 412,
    district: "حي الملقا",
    type: "سبا ومساج",
    isOpen: true,
    startingPrice: 300,
    nearestTime: "٣:٠٠ م",
    description: "تجربة سبا فاخرة بمعايير عالمية في قلب الرياض.",
    services: [
      { id: "s1", category: "سبا", name: "مساج استرخائي", price: 300, duration: 60, nearestTime: "٣:٠٠ م", nearestDate: "اليوم" },
      { id: "s2", category: "سبا", name: "مساج حجر ساخن", price: 450, duration: 75, nearestTime: "٥:٠٠ م", nearestDate: "اليوم" },
      { id: "s3", category: "عناية بالبشرة", name: "فيشل ذهبي", price: 500, duration: 50, nearestTime: "١:٠٠ م", nearestDate: "بكرة" },
    ],
    staff: [
      { id: "st1", name: "ليلى العمري", photo: "/images/staff-2.jpg", specialty: "مساج", rating: 4.9, nextAvailable: "٣:٠٠ م" },
    ],
  },
  {
    id: "4",
    name: "غلام بيوتي",
    image: "/images/salon-4.jpg",
    rating: 4.5,
    reviewCount: 98,
    district: "حي الياسمين",
    type: "صالون نسائي",
    isOpen: true,
    tag: "متاح اليوم",
    startingPrice: 50,
    nearestTime: "٩:٣٠ ص",
    description: "صالون متكامل لجميع خدمات التجميل والعناية.",
    services: [
      { id: "s1", category: "حواجب ورموش", name: "تشكيل حواجب", price: 50, duration: 20, nearestTime: "٩:٣٠ ص", nearestDate: "اليوم" },
      { id: "s2", category: "حواجب ورموش", name: "رموش كثيفة", price: 200, duration: 45, nearestTime: "١١:٠٠ ص", nearestDate: "اليوم" },
      { id: "s3", category: "شعر", name: "قص شعر", price: 100, duration: 35, nearestTime: "١٠:٠٠ ص", nearestDate: "اليوم" },
    ],
    staff: [
      { id: "st1", name: "منى الشهري", photo: "/images/staff-3.jpg", specialty: "حواجب ورموش", rating: 4.5, nextAvailable: "٩:٣٠ ص" },
    ],
  },
  {
    id: "5",
    name: "إليجانس",
    image: "/images/salon-5.jpg",
    rating: 4.7,
    reviewCount: 256,
    district: "حي الورود",
    type: "صالون نسائي",
    isOpen: true,
    startingPrice: 130,
    nearestTime: "١٠:٣٠ ص",
    description: "أناقة بلا حدود مع أفضل خبيرات التجميل.",
    services: [
      { id: "s1", category: "شعر", name: "قص شعر", price: 130, duration: 40, nearestTime: "١٠:٣٠ ص", nearestDate: "اليوم" },
      { id: "s2", category: "شعر", name: "صبغة كاملة", price: 300, duration: 80, nearestTime: "١:٠٠ م", nearestDate: "اليوم" },
      { id: "s3", category: "أظافر", name: "مناكير جل", price: 110, duration: 40, nearestTime: "١١:٠٠ ص", nearestDate: "اليوم" },
    ],
    staff: [
      { id: "st1", name: "عبير الدوسري", photo: "/images/staff-1.jpg", specialty: "شعر", rating: 4.7, nextAvailable: "١٠:٣٠ ص" },
    ],
  },
  {
    id: "6",
    name: "روز بيوتي",
    image: "/images/salon-6.jpg",
    rating: 4.4,
    reviewCount: 143,
    district: "حي الربيع",
    type: "صالون نسائي",
    isOpen: true,
    tag: "جديد",
    startingPrice: 80,
    nearestTime: "١٢:٠٠ م",
    description: "صالون جديد بمعايير عالية وخدمات متنوعة.",
    services: [
      { id: "s1", category: "عناية بالبشرة", name: "فيشل كوري", price: 350, duration: 50, nearestTime: "١٢:٠٠ م", nearestDate: "اليوم" },
      { id: "s2", category: "شعر", name: "قص وسشوار", price: 80, duration: 30, nearestTime: "١:٣٠ م", nearestDate: "اليوم" },
    ],
    staff: [
      { id: "st1", name: "دانة السبيعي", photo: "/images/staff-2.jpg", specialty: "بشرة", rating: 4.4, nextAvailable: "١٢:٠٠ م" },
    ],
  },
];

export const serviceCategories = [
  { id: "hair", name: "شعر" },
  { id: "nails", name: "أظافر" },
  { id: "brows", name: "حواجب ورموش" },
  { id: "skin", name: "عناية بالبشرة" },
  { id: "spa", name: "سبا" },
];

export const timePrefOptions = [
  { id: "nearest", label: "أقرب موعد" },
  { id: "today", label: "اليوم" },
  { id: "tomorrow", label: "بكرة" },
  { id: "thisWeek", label: "هذا الأسبوع" },
];

// Generate recommended appointments for a category
export function getRecommendations(categoryName: string): RecommendedAppointment[] {
  const matchingSalons = salons
    .filter((s) => s.isOpen && s.services.some((sv) => sv.category === categoryName))
    .map((salon) => {
      const service = salon.services.find((sv) => sv.category === categoryName)!;
      return { salon, service };
    });

  if (matchingSalons.length === 0) return [];

  // Sort by nearest time
  const nearest = [...matchingSalons].sort((a, b) =>
    a.service.nearestDate === "اليوم" && b.service.nearestDate !== "اليوم" ? -1 : 1
  )[0];

  // Sort by rating
  const topRated = [...matchingSalons].sort((a, b) => b.salon.rating - a.salon.rating)[0];

  // Sort by price
  const bestPrice = [...matchingSalons].sort((a, b) => a.service.price - b.service.price)[0];

  const results: RecommendedAppointment[] = [];
  const usedIds = new Set<string>();

  if (nearest) {
    results.push({ id: "rec1", salon: nearest.salon, service: nearest.service, label: "أقرب موعد", labelType: "nearest" });
    usedIds.add(nearest.salon.id + nearest.service.id);
  }
  if (topRated && !usedIds.has(topRated.salon.id + topRated.service.id)) {
    results.push({ id: "rec2", salon: topRated.salon, service: topRated.service, label: "الأعلى تقييمًا", labelType: "topRated" });
    usedIds.add(topRated.salon.id + topRated.service.id);
  }
  if (bestPrice && !usedIds.has(bestPrice.salon.id + bestPrice.service.id)) {
    results.push({ id: "rec3", salon: bestPrice.salon, service: bestPrice.service, label: "الأفضل سعرًا", labelType: "bestPrice" });
  }

  return results;
}
