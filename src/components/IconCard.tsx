import type { IconDefinition } from '../types/icon';
import type { IconSize, IconVariation } from '../types/icon';
import { IconRenderer } from './IconRenderer';

interface IconCardProps {
  icon: IconDefinition;
  size: IconSize;
  variation: IconVariation;
  solidColor?: string;
  onSelect?: (icon: IconDefinition) => void;
}

export function IconCard({ icon, size, variation, solidColor = '#000000', onSelect }: IconCardProps) {
  return (
    <article
      className="icon-card"
      data-icon-id={icon.id}
      onClick={() => onSelect?.(icon)}
      onKeyDown={(e) => e.key === 'Enter' && onSelect?.(icon)}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
    >
      <div className="icon-card__preview">
        <IconRenderer iconId={icon.id} size={size} variation={variation} solidColor={solidColor} />
      </div>
      <span className="icon-card__name">{icon.name}</span>
      <span className="icon-card__category">{icon.category}</span>
    </article>
  );
}
