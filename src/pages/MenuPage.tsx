import { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { DietaryFilter, MenuCategory, MenuItem } from '../types';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { DishCard } from '../components/DishCard';

interface MenuPageProps {
  getItemQuantity: (itemId: string) => number;
  onAddToCart: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

type CategoryTab = 'All' | MenuCategory;

const ALL_TABS: CategoryTab[] = ['All', ...MENU_CATEGORIES];

export function MenuPage({
  getItemQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
}: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryTab>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (dietaryFilter === 'veg' && !item.isVeg) {
        return false;
      }
      if (dietaryFilter === 'non-veg' && item.isVeg) {
        return false;
      }
      if (query) {
        const variantLabels = item.variants?.map((v) => v.label).join(' ') || '';
        const haystack = `${item.name} ${item.bengaliName || ''} ${variantLabels} ${item.description} ${item.category}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MENU_ITEMS.length };
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = MENU_ITEMS.filter((item) => item.category === cat).length;
    }
    return counts;
  }, []);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    dietaryFilter !== 'all' ||
    searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setDietaryFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Menu Page Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#9A6510]">
          Freshly Prepared Daily · 1:00 PM – 10:00 PM
        </p>
        <h1
          className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#1A1816]"
          style={{ textWrap: 'balance' }}
        >
          Our Menu
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#4F4A42] leading-relaxed">
          Browse dum biryanis, steaming soups, momos, crispy starters, tandoori
          kebabs, Bengali & North Indian curries, and fresh tandoori breads. Add
          items to your cart for instant WhatsApp pickup or delivery ordering.
        </p>
      </div>

      {/* Search + Veg / Non-Veg Filter Toolbar */}
      <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E6E0D6]">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#7D756A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search biryani, momo, kabab, fish fry, paneer..."
            aria-label="Search menu items"
            className="w-full pl-10 pr-10 py-2.5 min-h-[44px] rounded-lg bg-white border border-[#DCD5C9] text-sm text-[#1A1816] placeholder:text-[#8E877D] focus:outline-none focus:border-[#9A6510] focus:ring-2 focus:ring-[#C98E24]/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#7D756A] hover:text-[#1A1816] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Veg / Non-Veg Segmented Control */}
        <div
          className="inline-flex items-center p-1 rounded-lg bg-[#EFECE6] self-start md:self-auto"
          role="group"
          aria-label="Filter by dietary preference"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Veg' },
              { id: 'non-veg', label: 'Non-Veg' },
            ] as { id: DietaryFilter; label: string }[]
          ).map((option) => {
            const active = dietaryFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setDietaryFilter(option.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#1A1816] shadow-xs'
                    : 'text-[#57524A] hover:text-[#1A1816]'
                }`}
              >
                {option.id === 'veg' && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#1B7A43] shrink-0"
                    aria-hidden="true"
                  />
                )}
                {option.id === 'non-veg' && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#A62B2B] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mt-5 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="Menu categories"
      >
        {ALL_TABS.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6510] ${
                isActive
                  ? 'bg-[#1A1816] text-[#FAF8F4]'
                  : 'bg-[#EFECE6] text-[#4F4A42] hover:bg-[#E4DFD5] hover:text-[#1A1816]'
              }`}
            >
              <span>{category}</span>
              <span
                className={`ml-1.5 text-xs tabular-nums ${
                  isActive ? 'text-[#E3AF4B]' : 'text-[#7D756A]'
                }`}
              >
                ({categoryCounts[category]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Count & Reset Line */}
      <div className="mt-6 flex items-center justify-between gap-4 text-xs text-[#6B645A]">
        <p className="tabular-nums">
          Showing {filteredItems.length} of {MENU_ITEMS.length} dishes
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-[#9A6510] hover:text-[#1A1816] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Dish Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="mt-10 py-16 px-6 rounded-2xl bg-white border border-[#E6E0D6] text-center">
          <h2 className="font-display text-xl font-semibold text-[#1A1816]">
            No matching dishes found
          </h2>
          <p className="mt-2 text-sm text-[#57524A] max-w-md mx-auto">
            Try clearing your search keyword or switching back to all categories
            and dietary options.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Show All Dishes</span>
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredItems.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              getItemQuantity={getItemQuantity}
              onAdd={onAddToCart}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
            />
          ))}
        </div>
      )}
    </div>
  );
}
