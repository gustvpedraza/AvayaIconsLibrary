export type IconSize = 'small' | 'medium' | 'large';

export type IconVariation = 'gradient' | 'solid';

export interface IconDefinition {
  id: string;
  name: string;
  keywords: string[];
  category: string;
}

export const ICON_SIZES: Record<IconSize, number> = {
  small: 36,
  medium: 56,
  large: 112,
};
