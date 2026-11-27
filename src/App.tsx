import { useCallback, useEffect, useMemo, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ShoppingBag } from 'lucide-react';
import { CartItem, MenuItem, PageId } from './types';
import { MENU_ITEMS } from './data/menuData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'new_royal_foods_cart_v1';
const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'menu' || hash === 'about' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const entry of parsed) {
      const matched = MENU_ITEMS.find((item) => item.id === entry.id);
      if (matched && typeof entry.quantity === 'number' && entry.quantity > 0) {
        hydrated.push({ item: matched, quantity: Math.floor(entry.quantity) });
      }
    }
    return hydrated;
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Listen for Google Maps Platform Demo Key quota events
  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  // Sync browser hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      const compact = cartItems.map((entry) => ({
        id: entry.item.id,
        quantity: entry.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [cartItems]);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleIncrement = useCallback((itemId: string) => {
    setCartItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry,
      ),
    );
  }, []);

  const handleDecrement = useCallback((itemId: string) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemove = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const quantityMap = useMemo(() => {
    const lookup: Record<string, number> = {};
    for (const entry of cartItems) {
      lookup[entry.item.id] = entry.quantity;
    }
    return lookup;
  }, [cartItems]);

  const getItemQuantity = useCallback(
    (itemId: string) => quantityMap[itemId] || 0,
    [quantityMap],
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems],
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, entry) => sum + entry.item.price * entry.quantity,
        0,
      ),
    [cartItems],
  );

  const hasMapsKey = Boolean(GOOGLE_MAPS_API_KEY);

  const appShell = (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1A1816]">
      {/* Google Maps Platform Demo Key Quota Banner */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Sticky Top Navigation Bar */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Main Multi-Page Content */}
      <main className={`flex-1 ${totalItems > 0 ? 'pb-20 md:pb-0' : ''}`}>
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            getItemQuantity={getItemQuantity}
            onAddToCart={handleAddToCart}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
        )}

        {activePage === 'menu' && (
          <MenuPage
            getItemQuantity={getItemQuantity}
            onAddToCart={handleAddToCart}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'contact' && <ContactPage />}
      </main>

      {/* Editorial Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Compact Floating Mobile Cart Bar (visible only when items are in cart) */}
      {totalItems > 0 && !cartOpen && (
        <div className="fixed inset-x-0 bottom-0 z-40 md:hidden px-4 pb-3 pt-1 pointer-events-none">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="pointer-events-auto w-full h-13 px-4 rounded-xl bg-[#141311] text-[#FAF8F4] border border-[#D49B35]/50 shadow-xl flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ShoppingBag
                className="w-4 h-4 text-[#E3AF4B] shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold tabular-nums truncate">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} · ₹{subtotal}
              </span>
            </div>
            <span className="text-xs font-semibold text-[#E3AF4B] whitespace-nowrap shrink-0">
              View Cart & Order →
            </span>
          </button>
        </div>
      )}

      {/* Slide-Over Cart & WhatsApp Ordering Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClearCart={handleClearCart}
        onBrowseMenu={() => handleNavigate('menu')}
        mapsEnabled={hasMapsKey}
      />
    </div>
  );

  if (hasMapsKey) {
    return (
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        libraries={['places', 'marker', 'routes']}
        language="en"
        region="IN"
      >
        {appShell}
      </APIProvider>
    );
  }

  return appShell;
}
