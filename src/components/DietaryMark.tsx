interface DietaryMarkProps {
  isVeg: boolean;
  showLabel?: boolean;
}

/**
 * Standard Indian FSSAI vegetarian / non-vegetarian dietary indicator
 * paired with explicit accessible text (never conveyed by color alone).
 */
export function DietaryMark({ isVeg, showLabel = true }: DietaryMarkProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[3px] border ${
          isVeg ? 'border-[#1B7A43]' : 'border-[#A62B2B]'
        }`}
        aria-hidden="true"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg ? 'bg-[#1B7A43]' : 'bg-[#A62B2B]'
          }`}
        />
      </span>
      {showLabel && <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>}
      {!showLabel && <span className="sr-only">{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>}
    </span>
  );
}
