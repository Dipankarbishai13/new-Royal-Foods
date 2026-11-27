import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  getKitchenOpenStatus,
  OPENING_HOURS_SCHEDULE,
  RESTAURANT_INFO,
} from '../data/restaurantConfig';
import { LocationMap } from '../components/LocationMap';

export function ContactPage() {
  const kitchenStatus = getKitchenOpenStatus();
  const todayName = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
          Visit or Reach Us · {kitchenStatus.label}
        </p>
        <h1
          className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#1A1816]"
          style={{ textWrap: 'balance' }}
        >
          Contact & Location
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#4F4A42] leading-relaxed">
          Find us right at Moyna Bus Stand for dine-in and quick takeaway, or
          call and message us directly on WhatsApp for local delivery orders.
        </p>
      </div>

      {/* Split Directory & Interactive Map */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Directory Column */}
        <div className="lg:col-span-5 divide-y divide-[#E6E0D6]">
          {/* Address */}
          <div className="pb-6">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#9A6510]">
              Restaurant Address
            </h2>
            <div className="mt-3 flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-[#9A6510] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-lg font-semibold text-[#1A1816]">
                  {RESTAURANT_INFO.name}
                </p>
                <p className="mt-1 text-sm text-[#4F4A42] leading-relaxed">
                  {RESTAURANT_INFO.address}
                </p>
                <a
                  href={RESTAURANT_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6510] hover:text-[#1A1816] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct Call & WhatsApp Buttons */}
          <div className="py-6">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#9A6510]">
              Call or Order Directly
            </h2>
            <p className="mt-2 text-sm text-[#4F4A42]">
              Phone & WhatsApp Desk:{' '}
              <span className="font-semibold text-[#1A1816] tabular-nums">
                {RESTAURANT_INFO.phoneDisplay}
              </span>
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#1B7A43] hover:bg-[#156235] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Opening Hours Schedule */}
          <div className="py-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-sans text-xs font-semibold tracking-wider text-[#9A6510]">
                Opening Hours
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A]">
                <Clock className="w-3.5 h-3.5 text-[#9A6510]" aria-hidden="true" />
                <span>{kitchenStatus.label}</span>
              </span>
            </div>

            <dl className="mt-3.5 space-y-2 text-sm">
              {OPENING_HOURS_SCHEDULE.map((row) => {
                const isToday = row.day === todayName;
                return (
                  <div
                    key={row.day}
                    className={`flex items-center justify-between py-1 ${
                      isToday
                        ? 'font-semibold text-[#1A1816]'
                        : 'text-[#4F4A42]'
                    }`}
                  >
                    <dt>
                      {row.day}
                      {isToday && (
                        <span className="ml-2 text-xs font-medium text-[#9A6510]">
                          (Today)
                        </span>
                      )}
                    </dt>
                    <dd className="tabular-nums">{row.hours}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Facebook Profile Link */}
          <div className="pt-6">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#9A6510]">
              Social Media
            </h2>
            <p className="mt-2 text-sm text-[#4F4A42]">
              Follow our official Facebook profile for photos, menu updates, and
              special announcements.
            </p>
            <a
              href={RESTAURANT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#DCD5C9] bg-white hover:border-[#9A6510] text-sm font-semibold text-[#1A1816] hover:text-[#9A6510] transition-colors"
            >
              <span>Visit New ROYAL FOODS on Facebook</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Interactive Google Map */}
        <div className="lg:col-span-7 space-y-3">
          <LocationMap />
          <p className="text-xs text-[#6B645A]">
            Interactive map centered on Moyna Bus Stand (Hoglabarhi), West
            Bengal 721629. Tap the gold pin for directions.
          </p>
        </div>
      </div>
    </div>
  );
}
