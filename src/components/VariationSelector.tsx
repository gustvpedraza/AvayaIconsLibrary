import type { IconVariation } from '../types/icon';

interface VariationSelectorProps {
  value: IconVariation;
  onChange: (variation: IconVariation) => void;
}

const VARIATIONS: { value: IconVariation; label: string }[] = [
  { value: 'gradient', label: 'Gradient' },
  { value: 'solid', label: 'Solid' },
];

export function VariationSelector({ value, onChange }: VariationSelectorProps) {
  return (
    <div className="variation-selector" role="group" aria-label="Icon variation">
      {VARIATIONS.map(({ value: variation, label }) => (
        <button
          key={variation}
          type="button"
          className={`variation-selector__btn variation-selector__btn--${variation} ${value === variation ? 'is-active' : ''}`}
          onClick={() => onChange(variation)}
          aria-pressed={value === variation}
          aria-label={label}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
