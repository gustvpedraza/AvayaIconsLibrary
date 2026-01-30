import { useState, useEffect } from 'react';
import type { IconDefinition } from '../types/icon';
import type { IconSize, IconVariation } from '../types/icon';
import { ICON_SIZES } from '../types/icon';
import { getIconSrc, getIconDownloadFilename } from '../utils/iconUrls';
import { IconRenderer } from './IconRenderer';
import { SolidColorPicker } from './SolidColorPicker';

const VARIATIONS: { value: IconVariation; label: string }[] = [
  { value: 'gradient', label: 'Gradient' },
  { value: 'solid', label: 'Solid' },
];

interface IconDetailModalProps {
  icon: IconDefinition;
  initialVariation: IconVariation;
  size: IconSize;
  solidColor: string;
  onSolidColorChange: (hex: string) => void;
  onClose: () => void;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const n = parseInt(hex.replace(/^#/, ''), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

/** Draws image on canvas preserving aspect ratio (fit inside box, centered) */
function drawImageFit(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  boxSize: number
): void {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const scale = Math.min(boxSize / w, boxSize / h);
  const drawWidth = w * scale;
  const drawHeight = h * scale;
  const x = (boxSize - drawWidth) / 2;
  const y = (boxSize - drawHeight) / 2;
  ctx.drawImage(img, 0, 0, w, h, x, y, drawWidth, drawHeight);
}

/** Descarga el PNG al tamaño seleccionado manteniendo aspect ratio */
async function downloadGradient(iconId: string, pixelSize: number): Promise<void> {
  const url = getIconSrc(iconId);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = url;
  });

  const canvas = document.createElement('canvas');
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not available');

  drawImageFit(ctx, img, pixelSize);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png', 1);
  });
  if (!blob) throw new Error('Could not generate PNG');

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = getIconDownloadFilename(iconId, 'gradient');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
}

/** Genera un PNG con el icono en color sólido y lo descarga al tamaño seleccionado */
async function downloadSolid(iconId: string, hexColor: string, pixelSize: number): Promise<void> {
  const url = getIconSrc(iconId);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = url;
  });

  const canvas = document.createElement('canvas');
  canvas.width = pixelSize;
  canvas.height = pixelSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not available');

  drawImageFit(ctx, img, pixelSize);
  const imageData = ctx.getImageData(0, 0, pixelSize, pixelSize);
  const data = imageData.data;
  const { r, g, b } = hexToRgb(hexColor);

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (alpha > 0) {
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = alpha;
    }
  }
  ctx.putImageData(imageData, 0, 0);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/png', 1);
  });
  if (!blob) throw new Error('Could not generate PNG');

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = getIconDownloadFilename(iconId, 'solid');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
}

export function IconDetailModal({
  icon,
  initialVariation,
  size,
  solidColor,
  onSolidColorChange,
  onClose,
}: IconDetailModalProps) {
  const [selectedVariation, setSelectedVariation] = useState<IconVariation>(initialVariation);
  const [downloading, setDownloading] = useState(false);
  const pixelSize = ICON_SIZES[size];

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (selectedVariation === 'gradient') {
        await downloadGradient(icon.id, pixelSize);
      } else {
        await downloadSolid(icon.id, solidColor, pixelSize);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18 M6 6l12 12" />
          </svg>
        </button>

        <h2 id="modal-title" className="modal__title">
          {icon.name}
        </h2>
        <p className="modal__category">{icon.category}</p>
        <p className="modal__size">{pixelSize}×{pixelSize} px</p>

        <div className="modal__preview">
          <IconRenderer
            iconId={icon.id}
            size="large"
            variation={selectedVariation}
            solidColor={solidColor}
            className="modal__preview-img"
          />
        </div>

        <div className="modal__variations">
          <span className="modal__variations-label">Variations:</span>
          <div className="modal__variations-list">
            {VARIATIONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={`modal__variation-btn ${selectedVariation === value ? 'is-active' : ''}`}
                onClick={() => setSelectedVariation(value)}
                title={label}
              >
                <IconRenderer iconId={icon.id} size="medium" variation={value} solidColor={solidColor} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedVariation === 'solid' && (
          <div className="modal__color">
            <SolidColorPicker value={solidColor} onChange={onSolidColorChange} id="modal-solid-color" />
          </div>
        )}

        <button
          type="button"
          className="modal__download"
          onClick={handleDownload}
          disabled={downloading}
        >
          {downloading ? 'Downloading…' : 'Download PNG'}
        </button>
      </div>
    </div>
  );
}
