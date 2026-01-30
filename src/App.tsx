import { useMemo, useState } from 'react';
import type { IconDefinition } from './types/icon';
import type { IconSize, IconVariation } from './types/icon';
import { ICONS } from './data/icons';
import { SearchBar } from './components/SearchBar';
import { SizeSelector } from './components/SizeSelector';
import { VariationSelector } from './components/VariationSelector';
import { IconGrid } from './components/IconGrid';
import { IconDetailModal } from './components/IconDetailModal';
import { SolidColorPicker } from './components/SolidColorPicker';
import './App.css';

function filterIconsBySearch(icons: typeof ICONS, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return icons;
  return icons.filter(
    (icon) =>
      icon.name.toLowerCase().includes(q) ||
      icon.keywords.some((k) => k.toLowerCase().includes(q)) ||
      icon.category.toLowerCase().includes(q)
  );
}

function App() {
  const [search, setSearch] = useState('');
  const [size, setSize] = useState<IconSize>('medium');
  const [variation, setVariation] = useState<IconVariation>('gradient');
  const [solidColor, setSolidColor] = useState('#000000');
  const [selectedIcon, setSelectedIcon] = useState<IconDefinition | null>(null);

  const filteredIcons = useMemo(() => filterIconsBySearch(ICONS, search), [search]);

  const logoUrl = 'https://images.news.avaya.com/EloquaImages/clients/AvayaInc/%7B938a1255-3e04-4ef5-9d4e-c45a8227c42b%7D_avaya.png';

  return (
    <>
      <header className="page-header">
        <div className="page-header__inner">
          <img src={logoUrl} alt="Avaya" className="page-header__logo" />
        </div>
      </header>
      <div className="app">
        <header className="app-header">
        <h1 className="app-title">Icon Library</h1>
        <p className="app-subtitle">
          Choose size, variation and search icons for design and development.
        </p>

        <div className="app-controls">
          <SearchBar value={search} onChange={setSearch} />
          <div className="app-controls__row">
            <SizeSelector value={size} onChange={setSize} />
            <VariationSelector value={variation} onChange={setVariation} />
            {variation === 'solid' && (
              <SolidColorPicker value={solidColor} onChange={setSolidColor} />
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        <IconGrid
          icons={filteredIcons}
          size={size}
          variation={variation}
          solidColor={solidColor}
          onIconSelect={setSelectedIcon}
        />
      </main>

      <footer className="app-footer">
        <span>{filteredIcons.length} icons</span>
      </footer>

      {selectedIcon && (
        <IconDetailModal
          icon={selectedIcon}
          initialVariation={variation}
          size={size}
          solidColor={solidColor}
          onSolidColorChange={setSolidColor}
          onClose={() => setSelectedIcon(null)}
        />
      )}
      </div>
    </>
  );
}

export default App;
