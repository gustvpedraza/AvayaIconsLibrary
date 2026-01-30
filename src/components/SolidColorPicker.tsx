import { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';

interface SolidColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  id?: string;
}

const HEX_REGEX = /^#?[0-9A-Fa-f]{6}$/;

function toDisplayHex(hex: string): string {
  return (hex.startsWith('#') ? hex.slice(1) : hex).toUpperCase();
}

export function SolidColorPicker({ value: valueProp, onChange, id = 'solid-color' }: SolidColorPickerProps) {
  const [hexInput, setHexInput] = useState(() => toDisplayHex(valueProp));

  useEffect(() => {
    setHexInput(toDisplayHex(valueProp));
  }, [valueProp]);

  const handleColorChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleHexChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9A-Fa-f#]/g, '').slice(0, 7);
    setHexInput(raw);
    const withHash = raw.startsWith('#') ? raw : '#' + raw;
    if (HEX_REGEX.test(withHash)) onChange(withHash);
    else if (/^#?[0-9A-Fa-f]{6}$/.test(withHash)) onChange(withHash);
  };

  return (
    <div className="solid-color-picker">
      <label htmlFor={id} className="solid-color-picker__label">
        Select a color
      </label>
      <div className="solid-color-picker__inputs">
        <input
          type="color"
          id={id}
          value={valueProp}
          onChange={handleColorChange}
          className="solid-color-picker__swatch"
          aria-label="Choose color"
        />
        <input
          type="text"
          className="solid-color-picker__hex"
          value={hexInput}
          onChange={handleHexChange}
          placeholder="000000"
          maxLength={7}
          aria-label="Hex code"
        />
      </div>
    </div>
  );
}
