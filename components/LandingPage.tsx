// app/page.tsx
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  Leaf,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Sparkles,
  Clock,
  TrendingUp,
  Award,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { CATEGORIES, PRODUCTS } from "@/data/product";
import { useStore } from "@/stores/useStore";

import ProductCard from "@/components/ProductCard";

/* ---------------------------------------------------------
   Static content — edit copy/slides/deals/testimonials here
--------------------------------------------------------- */

const SLIDES = [
  {
    id: 1,
    eyebrow: "Fall Trail Collection",
    title: "Built for the miles after the trailhead ends",
    sub: "Rock plates, lugged rubber, and mesh that dries before you finish the descent.",
    cta: "Shop Trail",
    category: "Trail",
    from: "#3A5240",
    to: "#17201A",
  },
  {
    id: 2,
    eyebrow: "Race Day Ready",
    title: "Carbon-plated speed for the road",
    sub: "220 grams of propulsion, engineered for tempo days and PR attempts alike.",
    cta: "Shop Road",
    category: "Road",
    from: "#2E4B7A",
    to: "#151C2A",
  },
  {
    id: 3,
    eyebrow: "3-Season Alpine",
    title: "Ridgelines don't wait for good weather",
    sub: "Insulated, crampon-compatible boots for early starts and exposed terrain.",
    cta: "Shop Hike",
    category: "Hike",
    from: "#5C4A3A",
    to: "#1E1712",
  },
];

const FEATURES = [
  {
    Icon: Truck,
    title: "Free shipping over $150",
    desc: "Dispatched within 24 hours, tracked door to door.",
  },
  {
    Icon: RotateCcw,
    title: "60-day returns",
    desc: "Wear them on the actual trail before you decide.",
  },
  {
    Icon: ShieldCheck,
    title: "2-year warranty",
    desc: "Sole separation and stitching, fully covered.",
  },
  {
    Icon: Leaf,
    title: "30% recycled materials",
    desc: "Mesh and laces spun from reclaimed plastic.",
  },
];

const DEALS = [
  {
    title: "Bundle & save",
    desc: "2 pairs, 15% off both",
    code: "TWOPAIR15",
    icon: TrendingUp,
  },
  {
    title: "First order",
    desc: "10% off your first pair",
    code: "WELCOME10",
    icon: Sparkles,
  },
  {
    title: "Trade-in credit",
    desc: "$30 credit for old pairs",
    code: "RETIRE30",
    icon: Award,
  },
];

const TESTIMONIALS = [
  {
    name: "Priya N.",
    role: "Ultra runner",
    rating: 5,
    quote:
      "The Aerlite is the first trail shoe that hasn't blistered me on a 50k. Drains fast, grips wet roots.",
  },
  {
    name: "Marcus T.",
    role: "Weekend hiker",
    rating: 5,
    quote:
      "Ridgeback boots held up through a scree field that destroyed my last pair in a season.",
  },
  {
    name: "Elena V.",
    role: "Road racer",
    rating: 4,
    quote:
      "Velocity shaved real seconds off my tempo pace. Break-in period is short, which I liked.",
  },
];

/* ---------------------------------------------------------
   Countdown hook
--------------------------------------------------------- */

function useCountdown(hoursFromNow: number) {
  const target = useMemo(
    () => Date.now() + hoursFromNow * 3600 * 1000,
    [hoursFromNow],
  );

  const [remaining, setRemaining] = useState(target - Date.now());

  useEffect(() => {
    const id = setInterval(
      () => setRemaining(Math.max(0, target - Date.now())),
      1000,
    );

    return () => clearInterval(id);
  }, [target]);

  const totalSec = Math.floor(remaining / 1000);
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const ss = String(totalSec % 60).padStart(2, "0");

  return { hh, mm, ss };
}

/* ---------------------------------------------------------
   Hero slider — each CTA is a real link to /products
--------------------------------------------------------- */

function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;

    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  const go = (dir: number) =>
    setActive((i) => (i + dir + SLIDES.length) % SLIDES.length);

  const slide = SLIDES[active];

  return (
    <section
      className="relative overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center px-5 py-20 md:py-24"
      style={{
        background: `linear-gradient(135deg, ${slide.from} 0%, ${slide.to} 100%)`,
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      {/* Decorative elements */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0, transparent 40%),
            radial-gradient(circle at 10% 90%, rgba(255,255,255,0.06) 0, transparent 45%),
            radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0, transparent 70%)
          `,
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-48 h-48 rounded-full bg-white/5 blur-2xl animate-pulse delay-700" />

      <div
        key={slide.id}
        className="relative max-w-[640px] mx-auto w-full text-white animate-[lpFadeUp_0.6s_ease_both]">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-4">
          <span className="text-[11px] text-white/90 tracking-[0.1em] uppercase font-semibold">
            {slide.eyebrow}
          </span>
        </div>

        <h1 className="text-[clamp(36px,6vw,56px)] font-bold leading-[1.05] mt-2 tracking-[-0.03em]">
          {slide.title}
        </h1>

        <p className="text-white/80 text-[16px] md:text-[18px] mt-4 max-w-[480px] leading-[1.6]">
          {slide.sub}
        </p>

        <Link
          href={`/products?category=${encodeURIComponent(slide.category)}`}
          className="inline-flex items-center gap-2.5 mt-8 h-[52px] px-[28px] rounded-full border-none bg-white text-[#1e2a22] text-[14px] font-bold cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-200 no-underline group">
          {slide.cta}
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>

      {/* Navigation Buttons */}
      <button
        className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center cursor-pointer z-[3] hover:bg-white/20 transition-all duration-200 left-4 md:left-8"
        onClick={() => go(-1)}
        aria-label="Previous slide">
        <ChevronLeft size={22} />
      </button>

      <button
        className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white flex items-center justify-center cursor-pointer z-[3] hover:bg-white/20 transition-all duration-200 right-4 md:right-8"
        onClick={() => go(1)}
        aria-label="Next slide">
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-[3]">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            className={`h-1.5 rounded-full border-none bg-white/40 cursor-pointer transition-all duration-300 ${
              i === active ? "w-8 bg-white" : "w-1.5"
            }`}
            onClick={() => setActive(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Offers section
--------------------------------------------------------- */

function OffersSection() {
  const { hh, mm, ss } = useCountdown(46.2);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copy = (code: string) => {
    try {
      navigator.clipboard.writeText(code);
    } catch {
      /* clipboard unavailable, still show confirmation */
    }

    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1600);
  };

  return (
    <section className="max-w-[1180px] mx-auto px-5 py-16 md:py-20">
      <div className="bg-gradient-to-br from-[#2a362d] to-[#17201a] rounded-[24px] px-6 py-8 md:px-10 md:py-10 text-white flex flex-wrap gap-6 justify-between items-center relative overflow-hidden">
        {/* Decorative accent */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={18} className="text-white/70" />
            <span className="text-[11px] text-white/80 tracking-[0.1em] uppercase font-semibold">
              Limited-time drop
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mt-1">
            Extra 20% off trail gear
          </h2>

          <p className="text-white/70 text-[14px] mt-1.5 max-w-md">
            Ends in — the countdown is real, not decorative.
          </p>
        </div>

        <div className="flex items-center gap-2 relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[64px] hover:bg-white/15 transition-colors">
            <span className="block text-[24px] font-bold">{hh}</span>
            <small className="text-[10px] text-white/70 tracking-[0.08em] uppercase">
              hrs
            </small>
          </div>

          <span className="text-[22px] text-white/40 font-light">:</span>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[64px] hover:bg-white/15 transition-colors">
            <span className="block text-[24px] font-bold">{mm}</span>
            <small className="text-[10px] text-white/70 tracking-[0.08em] uppercase">
              min
            </small>
          </div>

          <span className="text-[22px] text-white/40 font-light">:</span>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 text-center min-w-[64px] hover:bg-white/15 transition-colors">
            <span className="block text-[24px] font-bold">{ss}</span>
            <small className="text-[10px] text-white/70 tracking-[0.08em] uppercase">
              sec
            </small>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 mt-6">
        {DEALS.map((d) => {
          const Icon = d.icon;
          return (
            <div
              className="bg-white border border-[#d9ded2] rounded-2xl p-5 flex flex-col gap-3.5 justify-between hover:shadow-md transition-shadow duration-200 group"
              key={d.code}>
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#edefea] group-hover:bg-[#e2e6df] transition-colors">
                    <Icon size={18} className="text-[#2a362d]" />
                  </div>
                  <h3 className="text-[15px] font-bold text-[#1e2a22]">
                    {d.title}
                  </h3>
                </div>
                <p className="text-[13px] text-[#5b675f] ml-[42px]">{d.desc}</p>
              </div>

              <button
                className="self-start text-[12px] border border-dashed border-[#d9ded2] bg-[#edefea] rounded-lg px-3.5 py-2.5 cursor-pointer inline-flex items-center gap-2 hover:border-[#4c6b54] hover:bg-[#e2e6df] transition-all duration-200 ml-[42px]"
                onClick={() => copy(d.code)}>
                {copiedCode === d.code ? (
                  <>
                    <Check size={14} className="text-green-600" /> Copied
                  </>
                ) : (
                  <>
                    {d.code} <Copy size={13} />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Featured teaser — a taste of the catalog
--------------------------------------------------------- */

function FeaturedTeaser() {
  const router = useRouter();
  const featured = PRODUCTS.slice(0, 4);

  const openProduct = (id: string) => {
    router.push(`/products?product=${encodeURIComponent(id)}`);
  };

  return (
    <section className="max-w-360 mx-auto px-5 py-16 md:py-20">
      <div className="flex flex-wrap gap-4 justify-between items-end mb-8">
        <div>
          <span className="text-[11px] text-[#5b675f] tracking-widest uppercase font-semibold">
            Shop the collection
          </span>
          <h2 className="text-[28px] md:text-[32px] font-bold mt-1.5 text-[#1e2a22]">
            Find your next pair
          </h2>
          <p className="text-[#5b675f] text-[14px] mt-1 max-w-md">
            Six shoes, one philosophy: grip when it&apos;s wet, cushion when
            it&apos;s long.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1e2a22] no-underline border-b-2 border-[#1e2a22] pb-1 hover:gap-3 transition-all duration-200 group">
          View all
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={openProduct}
            delayMs={index * 45}
          />
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 h-[48px] px-6 rounded-full border-2 border-[#d9ded2] bg-white text-[#1e2a22] text-[14px] font-semibold no-underline hover:bg-[#1e2a22] hover:text-white hover:border-[#1e2a22] transition-all duration-200 group">
          View all products
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </Link>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Features Section
--------------------------------------------------------- */

function FeaturesSection() {
  return (
    <section className="max-w-[1180px] mx-auto px-5 py-16 md:py-20">
      <div className="text-center mb-10">
        <span className="text-[11px] text-[#5b675f] tracking-[0.1em] uppercase font-semibold">
          Why Trailhead
        </span>
        <h2 className="text-[28px] md:text-[32px] font-bold mt-1.5 text-[#1e2a22]">
          Built for the long haul
        </h2>
        <p className="text-[#5b675f] text-[14px] mt-1 max-w-md mx-auto">
          Every detail engineered for the trail, the road, and everything
          between.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {FEATURES.map((f) => (
          <div
            className="flex flex-col gap-3 p-6 bg-white border border-[#d9ded2] rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
            key={f.title}>
            <div className="p-2.5 rounded-xl bg-[#edefea] w-fit group-hover:bg-[#e2e6df] transition-colors">
              <f.Icon size={22} strokeWidth={1.5} className="text-[#2a362d]" />
            </div>
            <h3 className="text-[16px] font-bold text-[#1e2a22] m-0">
              {f.title}
            </h3>
            <p className="text-[13px] text-[#5b675f] leading-[1.6] m-0">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Testimonials Section
--------------------------------------------------------- */

function TestimonialsSection() {
  return (
    <section className="max-w-[1180px] mx-auto px-5 py-16 md:py-20">
      <div className="text-center mb-10">
        <span className="text-[11px] text-[#5b675f] tracking-[0.1em] uppercase font-semibold">
          From the trail
        </span>
        <h2 className="text-[28px] md:text-[32px] font-bold mt-1.5 text-[#1e2a22]">
          What runners are saying
        </h2>
        <p className="text-[#5b675f] text-[14px] mt-1 max-w-md mx-auto">
          Real feedback from real athletes who put our gear to the test.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {TESTIMONIALS.map((t, index) => (
          <div
            className="bg-white border border-[#d9ded2] rounded-2xl p-6 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
            key={t.name}
            style={{
              animationDelay: `${index * 100}ms`,
            }}>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < t.rating ? "#C79A3B" : "none"}
                  strokeWidth={1.5}
                  className={i < t.rating ? "text-[#C79A3B]" : "text-[#d9ded2]"}
                />
              ))}
            </div>

            <p className="text-[14px] leading-[1.6] text-[#1e2a22] m-0">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="mt-2 pt-3 border-t border-[#edefea]">
              <div className="text-[14px] font-bold text-[#1e2a22]">
                {t.name}
              </div>
              <div className="text-[12px] text-[#5b675f]">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Newsletter Section
--------------------------------------------------------- */



/* ---------------------------------------------------------
   Marquee
--------------------------------------------------------- */

function Marquee() {
  return (
    <div className="bg-[#1e2a22] text-white/85 overflow-hidden py-3 border-y border-white/5">
      <div className="flex gap-6 whitespace-nowrap w-max animate-[lpMarquee_25s_linear_infinite] text-[12px] tracking-[0.08em] font-medium">
        {Array.from({ length: 2 }).map((_, rep) => (
          <span key={rep} className="flex gap-6 items-center">
            <span>FREE SHIPPING OVER $150</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>24HR TRAIL GUARANTEE</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>EXTRA 20% OFF SELECT GEAR</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>60-DAY RETURNS</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>2-YEAR WARRANTY</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>30% RECYCLED MATERIALS</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   Page
--------------------------------------------------------- */

export default function LandingPage() {
  return (
    <div className="font-['DM_Sans',Arial,sans-serif] text-[#1e2a22]  bg-[#edefea]">
      <HeroSlider />
      <Marquee />
      <OffersSection />
      <FeaturedTeaser />
      <FeaturesSection />
      <TestimonialsSection />
     
    </div>
  );
}
