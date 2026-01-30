import type { IconSize } from '../types/icon';

interface SizeSelectorProps {
  value: IconSize;
  onChange: (size: IconSize) => void;
}

const SIZES: { value: IconSize; label: string }[] = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

export function SizeSelector({ value, onChange }: SizeSelectorProps) {
  return (
    <div className="size-selector" role="group" aria-label="Icon size">
      {SIZES.map(({ value: size, label }) => (
        <button
          key={size}
          type="button"
          className={`size-selector__btn ${value === size ? 'is-active' : ''}`}
          onClick={() => onChange(size)}
          aria-pressed={value === size}
          aria-label={label}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
