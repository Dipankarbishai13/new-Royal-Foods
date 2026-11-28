import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import { BrandImage } from './BrandImage';
import { DietaryMark } from './DietaryMark';

interface DishCardProps {
  item: MenuItem;
  getItemQuantity: (itemId: string) => number;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

export function DishCard({
  item,
  getItemQuantity,
  onAdd,
  onIncrement,
  onDecrement,
}: DishCardProps) {
  const variants = item.variants;
  const defaultVariant =
    variants?.find((variant) => variant.label === 'Full') ?? variants?.[0];
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    defaultVariant?.id ?? null,
  );

  const activeVariant =
    variants?.find((variant) => variant.id === selectedVariantId) ??
    defaultVariant;

  const activeId = activeVariant ? activeVariant.id : item.id;
  const activePrice = activeVariant ? activeVariant.price : item.price;
  const activePortion = activeVariant ? activeVariant.portion : item.portion;
  const activeImage = activeVariant?.image || item.image;
  const activeCartName = activeVariant
    ? `${item.name} (${activeVariant.label})`
    : item.name;
  const quantity = getItemQuantity(activeId);

  const handleAdd = () => {
    if (activeVariant) {
      onAdd({
        ...item,
        id: activeVariant.id,
        name: activeCartName,
        price: activeVariant.price,
        portion: activeVariant.portion,
        image: activeImage,
        variants: undefined,
      });
    } else {
      onAdd(item);
    }
  };

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E6E0D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D49B35]/60">
      {/* 4:3 Dish Photography */}
      <div className="relative aspect-[4/3] w-full bg-[#1C1A17] overflow-hidden">
        <BrandImage
          src={activeImage}
          alt={activeCartName}
          fallbackLabel={item.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Uniform Card Body */}
      <div className="flex-1 flex flex-col p-5">
        {/* Clean Unboxed Metadata Line */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B645A]">
          <DietaryMark isVeg={item.isVeg} />
          <span className="truncate">{item.category}</span>
        </div>

        {/* Dish Title, Bengali Name & Half/Full Switch */}
        <div className="mt-2 flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-[#1A1816] leading-snug">
              {item.name}
            </h3>
            {item.bengaliName && (
              <p className="mt-0.5 text-xs font-medium text-[#9A6510]">
                {item.bengaliName}
              </p>
            )}
          </div>

          {variants && variants.length > 1 && activeVariant && (
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE6] border border-[#E2DACD] shrink-0"
              role="group"
              aria-label={`Select portion for ${item.name}`}
            >
              {variants.map((variant) => {
                const isSelected = activeVariant.id === variant.id;
                const variantQty = getItemQuantity(variant.id);
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`px-2.5 py-1 min-h-[28px] rounded-md text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#1A1816] text-[#FAF8F4] shadow-xs'
                        : 'text-[#57524A] hover:text-[#1A1816]'
                    }`}
                  >
                    {variant.label}
                    {variantQty > 0 ? ` (${variantQty})` : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quiet Portion Note */}
        {activePortion && (
          <p className="mt-0.5 text-xs text-[#7D756A]">{activePortion}</p>
        )}

        {/* Short Description */}
        <p className="mt-2.5 text-sm text-[#4F4A42] leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Price & Interactive Quantity Control Baseline */}
        <div className="mt-5 pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-xs text-[#7D756A]">
              {activeVariant ? `${activeVariant.label} Price` : 'Price'}
            </span>
            <span className="text-lg font-bold text-[#1A1816] tabular-nums">
              ₹{activePrice}
            </span>
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6510]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <div
              className="inline-flex items-center rounded-lg border border-[#C98E24] bg-[#FAF8F4] overflow-hidden shrink-0"
              role="group"
              aria-label={`Quantity controls for ${activeCartName}`}
            >
              <button
                type="button"
                onClick={() => onDecrement(activeId)}
                aria-label={`Decrease quantity of ${activeCartName}`}
                className="inline-flex items-center justify-center w-10 h-10 text-[#1A1816] hover:bg-[#EFE9DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9A6510]"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                className="min-w-[32px] text-center text-sm font-bold text-[#1A1816] tabular-nums"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onIncrement(activeId)}
                aria-label={`Increase quantity of ${activeCartName}`}
                className="inline-flex items-center justify-center w-10 h-10 text-[#1A1816] hover:bg-[#EFE9DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#9A6510]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
