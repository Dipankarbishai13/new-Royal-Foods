import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X, Phone, Clock, MessageCircle } from 'lucide-react';
import { PageId } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantConfig';
import { BrandImage } from './BrandImage';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#141311]/95 backdrop-blur-md border-b border-white/10 text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo + Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D49B35] rounded-sm cursor-pointer"
          >
            <span className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#D49B35]/60 shrink-0 bg-black">
              <BrandImage
                src={RESTAURANT_INFO.logoImage}
                alt={`${RESTAURANT_INFO.name} Logo`}
                variant="logo"
                className="w-full h-full object-cover scale-[1.06]"
              />
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#FAF8F4] whitespace-nowrap">
              {RESTAURANT_INFO.name}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D49B35] rounded-sm ${
                    isActive
                      ? 'text-[#E3AF4B]'
                      : 'text-[#FAF8F4]/80 hover:text-[#FAF8F4]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D49B35]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Cart Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#C98E24] hover:bg-[#B47B1B] text-[#141311] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F4]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Cart</span>
              <span
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#141311] text-[#FAF8F4] text-xs font-semibold tabular-nums"
                aria-hidden="true"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FAF8F4] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D49B35]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-[290px] max-w-[85vw] bg-[#141311] text-[#FAF8F4] flex flex-col justify-between border-r border-white/10 shadow-2xl">
            <div>
              <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#D49B35]/60 shrink-0 bg-black">
                    <BrandImage
                      src={RESTAURANT_INFO.logoImage}
                      alt={`${RESTAURANT_INFO.name} Logo`}
                      variant="logo"
                      className="w-full h-full object-cover scale-[1.06]"
                    />
                  </span>
                  <span className="font-display text-base font-semibold truncate">
                    {RESTAURANT_INFO.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="p-4 flex flex-col gap-1" aria-label="Mobile pages">
                {NAV_LINKS.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleLinkClick(link.id)}
                      className={`w-full text-left px-4 py-3 min-h-[44px] rounded-lg text-base font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C98E24]/15 text-[#E3AF4B]'
                          : 'text-[#FAF8F4]/85 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-5 border-t border-white/10 space-y-3 text-sm text-[#FAF8F4]/75">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D49B35] shrink-0" aria-hidden="true" />
                <span>Mon – Sun: {RESTAURANT_INFO.hoursShort}</span>
              </div>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#E3AF4B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D49B35] shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#C98E24] text-[#141311] font-semibold hover:bg-[#B47B1B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
