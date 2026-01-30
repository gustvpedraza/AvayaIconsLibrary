const ICONS_BASE = '/icons';

/** URL of the original PNG (gradient = icon as-is). All icons use {id}.png. Encodes id for spaces/special chars. */
export function getIconSrc(iconId: string): string {
  return `${ICONS_BASE}/${encodeURIComponent(iconId)}.png`;
}

export function getIconDownloadFilename(iconId: string, variation: 'gradient' | 'solid'): string {
  return variation === 'gradient' ? `${iconId}.png` : `${iconId}-solid.png`;
}
