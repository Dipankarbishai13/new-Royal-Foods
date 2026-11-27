import { ArrowRight, ExternalLink, MapPin, ShieldCheck, Utensils } from 'lucide-react';
import { PageId } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantConfig';
import { BrandImage } from '../components/BrandImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const KITCHEN_VALUES = [
  {
    number: '01',
    title: 'Everyday Taste & Freshness',
    text: 'We prepare our biryani masala, marinades, and gravies fresh daily using whole aromatic spices, aged basmati rice, and carefully selected local produce — never shortcuts.',
  },
  {
    number: '02',
    title: 'Clean Kitchen & Hygiene First',
    text: 'Clean preparation counters, fresh cooking oil rotation, and carefully sealed takeaway containers ensure every meal arrives hot, safe, and appetizing.',
  },
  {
    number: '03',
    title: 'Dine-In, Takeaway & Local Delivery',
    text: 'Whether you are stopping by Moyna Bus Stand for hot momos and fish fry, sitting down for dinner with family, or ordering biryani home on WhatsApp, you receive the same generous portions.',
  },
] as const;

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Story Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
              Our Story · Moyna (Hoglabarhi)
            </p>
            <h1
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1A1816] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Bringing warm, hearty meals to Moyna Bus Stand every day
            </h1>
            <p className="mt-5 text-base text-[#4F4A42] leading-relaxed">
              At <strong className="font-semibold text-[#1A1816]">{RESTAURANT_INFO.name}</strong>,
              great food begins with honest cooking and genuine local
              hospitality. Positioned right at Bus Stand, Moyna (Hoglabarhi), we
              serve travelers, local families, students, and late-evening food
              lovers across West Bengal 721629.
            </p>
            <p className="mt-4 text-base text-[#4F4A42] leading-relaxed">
              From slow-cooked Kolkata-style Chicken and Mutton Biryani to
              steaming momos, Katla fish fry, smoky tandoori kebabs, and rich
              Bengali Chicken & Mutton Kosha paired with hot tandoori naan,
              every plate is crafted to deliver satisfying flavor and honest
              value.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[#E6E0D6] text-sm text-[#4F4A42]">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#9A6510] shrink-0" aria-hidden="true" />
                <span>Open 7 Days · {RESTAURANT_INFO.hoursShort}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9A6510] shrink-0" aria-hidden="true" />
                <span>Fresh & Hygienic Kitchen</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E6E0D6] bg-[#1C1A17]">
              <BrandImage
                src="/src/assets/images/dish_chicken_kosha_1795757849961.jpg"
                alt="Slow-cooked Bengali Chicken Kosha and Butter Naan prepared at New ROYAL FOODS"
                fallbackLabel="New ROYAL FOODS Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Standards & Experience */}
      <section className="bg-[#F2EFE9] border-y border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
              Our Commitment
            </p>
            <h2
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#1A1816]"
              style={{ textWrap: 'balance' }}
            >
              Crafted with care for dine-in, takeaway, and home delivery
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD5C9]">
            {KITCHEN_VALUES.map((value) => (
              <div
                key={value.number}
                className="py-6 md:py-0 md:px-8 first:pt-0 md:first:pl-0 last:pb-0 md:last:pr-0"
              >
                <span className="font-display text-2xl font-semibold text-[#9A6510] tabular-nums">
                  {value.number}.
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#1A1816]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4F4A42] leading-relaxed">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facebook Community CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-2xl bg-[#141311] text-[#FAF8F4] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-white/10">
          <div className="flex items-start sm:items-center gap-5 max-w-2xl">
            <span className="w-18 h-18 rounded-full overflow-hidden ring-2 ring-[#D49B35]/60 shrink-0 bg-black">
              <BrandImage
                src={RESTAURANT_INFO.logoImage}
                alt={`${RESTAURANT_INFO.name} Official Logo`}
                variant="logo"
                className="w-full h-full object-cover scale-[1.06]"
              />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E3AF4B]">
                Stay Connected with Us
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F4]">
                Follow {RESTAURANT_INFO.name} on Facebook
              </h2>
              <p className="mt-2 text-sm text-[#FAF8F4]/75 leading-relaxed">
                Get updates on daily kitchen specials, festive biryani combos,
                and community announcements straight from our official Facebook
                page.
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#FAF8F4]/60">
                <MapPin className="w-3.5 h-3.5 text-[#D49B35] shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RESTAURANT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#C98E24] hover:bg-[#B47B1B] text-[#141311] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Follow Facebook Page</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-lg border border-white/25 hover:border-[#E3AF4B] text-[#FAF8F4] hover:text-[#E3AF4B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
