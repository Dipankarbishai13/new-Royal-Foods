import { Minus, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import { BrandImage } from './BrandImage';
import { DietaryMark } from './DietaryMark';

interface DishCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

export function DishCard({
  item,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
}: DishCardProps) {
  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E6E0D6] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D49B35]/60">
      {/* 4:3 Dish Photography */}
      <div className="relative aspect-[4/3] w-full bg-[#1C1A17] overflow-hidden">
        <BrandImage
          src={item.image}
          alt={item.name}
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

        {/* Dish Title & Bengali Name */}
        <h3 className="mt-2 font-display text-lg font-semibold text-[#1A1816] leading-snug">
          {item.name}
        </h3>
        {item.bengaliName && (
          <p className="mt-0.5 text-xs font-medium text-[#9A6510]">
            {item.bengaliName}
          </p>
        )}

        {/* Quiet Portion Note */}
        {item.portion && (
          <p className="mt-0.5 text-xs text-[#7D756A]">{item.portion}</p>
        )}

        {/* Short Description */}
        <p className="mt-2.5 text-sm text-[#4F4A42] leading-relaxed flex-1">
          {item.description}
        </p>

        {/* Price & Interactive Quantity Control Baseline */}
        <div className="mt-5 pt-4 border-t border-[#EFECE6] flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-xs text-[#7D756A]">Price</span>
            <span className="text-lg font-bold text-[#1A1816] tabular-nums">
              ₹{item.price}
            </span>
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(item)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#1A1816] hover:bg-[#9A6510] text-[#FAF8F4] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6510]"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
          ) : (
            <div
              className="inline-flex items-center rounded-lg border border-[#C98E24] bg-[#FAF8F4] overflow-hidden shrink-0"
              role="group"
              aria-label={`Quantity controls for ${item.name}`}
            >
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                aria-label={`Decrease quantity of ${item.name}`}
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
                onClick={() => onIncrement(item.id)}
                aria-label={`Increase quantity of ${item.name}`}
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
