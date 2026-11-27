import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageId } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantConfig';
import { BrandImage } from './BrandImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#141311] text-[#FAF8F4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-full overflow-hidden ring-1 ring-[#D49B35]/60 shrink-0 bg-black">
                <BrandImage
                  src={RESTAURANT_INFO.logoImage}
                  alt={`${RESTAURANT_INFO.name} Logo`}
                  variant="logo"
                  className="w-full h-full object-cover scale-[1.06]"
                />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-[#FAF8F4]">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#FAF8F4]/75 max-w-md tracking-[0.01em]">
              {RESTAURANT_INFO.tagline}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={RESTAURANT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#E3AF4B] hover:text-[#F0C56B] font-medium transition-colors"
              >
                <span>Follow on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={RESTAURANT_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FAF8F4]/85 hover:text-[#E3AF4B] font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Order Desk</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#E3AF4B]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/80">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'menu', label: 'Full Menu' },
                  { id: 'about', label: 'About Us' },
                  { id: 'contact', label: 'Contact & Location' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#E3AF4B] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="md:col-span-4 space-y-3.5">
            <h2 className="font-sans text-xs font-semibold tracking-wider text-[#E3AF4B]">
              Visit & Hours
            </h2>
            <div className="space-y-3 text-sm text-[#FAF8F4]/80">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#D49B35] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-[#D49B35] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{RESTAURANT_INFO.hoursDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#D49B35] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-[#E3AF4B] transition-colors tabular-nums"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F4]/55">
          <p>
            © {year} {RESTAURANT_INFO.name}. All rights reserved.
          </p>
          <p className="text-[#FAF8F4]/75 font-medium">
            Made with ❤️ by Dipankar
          </p>
          <p>Bus Stand, Moyna (Hoglabarhi), West Bengal 721629</p>
        </div>
      </div>
    </footer>
  );
}
