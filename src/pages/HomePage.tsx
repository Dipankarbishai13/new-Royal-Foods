import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { MenuItem, PageId } from '../types';
import { MENU_ITEMS } from '../data/menuData';
import { getKitchenOpenStatus, RESTAURANT_INFO } from '../data/restaurantConfig';
import { BrandImage } from '../components/BrandImage';
import { DishCard } from '../components/DishCard';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  getItemQuantity: (itemId: string) => number;
  onAddToCart: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Freshly Prepared',
    description:
      'Every biryani handi, tandoori kebab, steaming momo, and Bengali curry is cooked fresh in small batches with whole spices and quality daily produce.',
  },
  {
    number: '02',
    title: 'Prime Location at Moyna Bus Stand',
    description:
      'Conveniently situated right at Bus Stand, Moyna (Hoglabarhi) — effortless to drop by for a hot meal or quick takeaway on your way home.',
  },
  {
    number: '03',
    title: 'Fast WhatsApp Ordering',
    description:
      'Build your meal right here on the website and send your itemized self-pickup or local Moyna home delivery order directly to our kitchen.',
  },
] as const;

export function HomePage({
  onNavigate,
  getItemQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
}: HomePageProps) {
  const bestsellers = MENU_ITEMS.filter((item) => item.isBestseller);
  const kitchenStatus = getKitchenOpenStatus();

  return (
    <div>
      {/* Editorial Hospitality Hero */}
      <section className="bg-[#141311] text-[#FAF8F4] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              {/* Unboxed Metadata & Live Opening Hours Line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#E3AF4B] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{kitchenStatus.label}</span>
                </span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#FAF8F4]/80">
                  Mon – Sun, {RESTAURANT_INFO.hoursShort}
                </span>
              </div>

              <h1
                className="mt-5 font-display font-semibold tracking-tight text-[#FAF8F4] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {RESTAURANT_INFO.name}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#FAF8F4]/80 leading-relaxed max-w-xl tracking-[0.01em]">
                {RESTAURANT_INFO.tagline}
              </p>

              {/* Location line */}
              <div className="mt-5 flex items-center gap-2 text-sm text-[#FAF8F4]/65">
                <MapPin className="w-4 h-4 text-[#D49B35] shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#C98E24] hover:bg-[#B47B1B] text-[#141311] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={RESTAURANT_INFO.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg border border-white/25 hover:border-[#E3AF4B] text-[#FAF8F4] hover:text-[#E3AF4B] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49B35]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Dominant Focal Photography */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-[#1C1A17]">
                <BrandImage
                  src={RESTAURANT_INFO.heroImage}
                  alt="Signature Chicken Dum Biryani, Chicken Kosha, and Butter Naan at New ROYAL FOODS"
                  fallbackLabel={RESTAURANT_INFO.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-end p-5"
                  aria-hidden="true"
                >
                  <p className="text-xs sm:text-sm font-medium text-[#FAF8F4]/95">
                    Dum Biryani · Tandoori Kebabs · Momos · Bengali Curries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers & Popular Dishes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D6]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
              Kitchen Favorites
            </p>
            <h2
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#1A1816]"
              style={{ textWrap: 'balance' }}
            >
              Bestsellers & Popular Dishes
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A6510] hover:text-[#1A1816] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>View All {MENU_ITEMS.length} Dishes</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {bestsellers.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              quantity={getItemQuantity(item.id)}
              onAdd={onAddToCart}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
            />
          ))}
        </div>
      </section>

      {/* Highlights Section (Airy Hairline Editorial Rhythm) */}
      <section className="bg-[#F2EFE9] border-t border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
              Why Moyna Chooses Us
            </p>
            <h2
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#1A1816]"
              style={{ textWrap: 'balance' }}
            >
              Honest cooking, generous plates, right where you need us
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD5C9]">
            {HIGHLIGHTS.map((highlight) => (
              <div
                key={highlight.number}
                className="py-6 md:py-0 md:px-8 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0"
              >
                <span className="font-display text-2xl font-semibold text-[#9A6510] tabular-nums">
                  {highlight.number}.
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#1A1816]">
                  {highlight.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4F4A42] leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
