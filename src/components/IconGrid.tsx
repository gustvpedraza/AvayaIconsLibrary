import type { IconDefinition } from '../types/icon';
import type { IconSize, IconVariation } from '../types/icon';
import { IconCard } from './IconCard';

interface IconGridProps {
  icons: IconDefinition[];
  size: IconSize;
  variation: IconVariation;
  solidColor?: string;
  onIconSelect?: (icon: IconDefinition) => void;
}

export function IconGrid({ icons, size, variation, solidColor = '#000000', onIconSelect }: IconGridProps) {
  if (icons.length === 0) {
    return (
      <div className="icon-grid__empty">
        <p>No icons found with that criteria.</p>
        <p>Try other words or clear the filter.</p>
      </div>
    );
  }

  return (
    <div className="icon-grid">
      {icons.map((icon) => (
        <IconCard
          key={icon.id}
          icon={icon}
          size={size}
          variation={variation}
          solidColor={solidColor}
          onSelect={onIconSelect}
        />
      ))}
    </div>
  );
}
