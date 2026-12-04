import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ICONS } from '../data/icons';
import { COLOR_PALETTES, LOGO_FONTS } from '../data/presets';
import { BadgeShape, IconCategory, LogoLayout, LogoState } from '../types/logo';
import { renderIconSvgNodes } from './LogoSvgRenderer';

interface InspectorPanelProps {
  state: LogoState;
  onChange: (patch: Partial<LogoState>) => void;
}

type InspectorTab = 'brand' | 'icon' | 'layout' | 'color';

const ICON_CATEGORIES: IconCategory[] = ['All', 'Geometric', 'Tech', 'Nature', 'Craft', 'Commerce'];

const LAYOUT_OPTIONS: { id: LogoLayout; label: string }[] = [
  { id: 'left', label: 'Left' },
  { id: 'top', label: 'Stacked' },
  { id: 'right', label: 'Right' },
  { id: 'textOnly', label: 'Wordmark' },
  { id: 'iconOnly', label: 'Mark Only' },
];

const BADGE_OPTIONS: { id: BadgeShape; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'circle', label: 'Circle' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'square', label: 'Square' },
];

export const InspectorPanel: React.FC<InspectorPanelProps> = ({ state, onChange }) => {
  const [activeTab, setActiveTab] = useState<InspectorTab>('brand');
  const [iconQuery, setIconQuery] = useState('');
  const [iconCategory, setIconCategory] = useState<IconCategory>('All');

  const selectedFontMeta = useMemo(
    () => LOGO_FONTS.find((f) => f.family === state.fontFamily) || LOGO_FONTS[0],
    [state.fontFamily]
  );

  const filteredIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    return ICONS.filter((icon) => {
      const matchesCat = iconCategory === 'All' || icon.category === iconCategory;
      const matchesQuery =
        q === '' || icon.name.toLowerCase().includes(q) || icon.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [iconCategory, iconQuery]);

  const handleFontChange = (family: string) => {
    const fontMeta = LOGO_FONTS.find((f) => f.family === family);
    if (!fontMeta) {
      onChange({ fontFamily: family });
      return;
    }
    const nextWeight = fontMeta.weights.includes(state.fontWeight)
      ? state.fontWeight
      : fontMeta.weights[fontMeta.weights.length - 1];
    onChange({ fontFamily: family, fontWeight: nextWeight });
  };

  const handleSwapColors = () => {
    onChange({
      bgColor: state.textColor,
      textColor: state.bgColor,
      badgeColor: state.bgColor,
      iconColor: state.textColor,
    });
  };

  return (
    <aside className="w-full lg:w-[360px] xl:w-[380px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-neutral-200 flex flex-col h-auto lg:h-full">
      {/* Segmented Inspector Tabs */}
      <div className="p-3 border-b border-neutral-200">
        <div className="grid grid-cols-4 gap-1 p-1 bg-neutral-100 rounded-lg">
          {(
            [
              { id: 'brand', label: 'Type' },
              { id: 'icon', label: 'Symbol' },
              { id: 'layout', label: 'Layout' },
              { id: 'color', label: 'Color' },
            ] as { id: InspectorTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900 ${
                activeTab === tab.id
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Controls */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {activeTab === 'brand' && (
          <>
            <div className="space-y-4">
              <div>
                <label htmlFor="brand-name-input" className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Brand Name
                </label>
                <input
                  id="brand-name-input"
                  type="text"
                  value={state.brandName}
                  maxLength={32}
                  onChange={(e) => onChange({ brandName: e.target.value })}
                  placeholder="Enter brand name"
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="tagline-input" className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Tagline
                </label>
                <input
                  id="tagline-input"
                  type="text"
                  value={state.tagline}
                  maxLength={48}
                  onChange={(e) => onChange({ tagline: e.target.value })}
                  placeholder="Optional descriptor"
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-medium text-neutral-700">Uppercase Brand Name</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={state.uppercase}
                  onClick={() => onChange({ uppercase: !state.uppercase })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
                    state.uppercase ? 'bg-neutral-900' : 'bg-neutral-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      state.uppercase ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            <div className="space-y-4">
              <div>
                <label htmlFor="font-family-select" className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Typeface
                </label>
                <select
                  id="font-family-select"
                  value={state.fontFamily}
                  onChange={(e) => handleFontChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-200 rounded-lg text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                >
                  {LOGO_FONTS.map((font) => (
                    <option key={font.family} value={font.family}>
                      {font.family} ({font.category})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-neutral-700 mb-1.5">Weight</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedFontMeta.weights.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => onChange({ fontWeight: w })}
                      className={`px-3 py-1.5 text-xs font-studio-mono rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        state.fontWeight === w
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="font-size-slider" className="text-xs font-medium text-neutral-700">
                    Font Size
                  </label>
                  <span className="text-xs font-studio-mono text-neutral-500">{state.fontSize} px</span>
                </div>
                <input
                  id="font-size-slider"
                  type="range"
                  min={24}
                  max={96}
                  step={1}
                  value={state.fontSize}
                  onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
                  className="w-full studio-slider"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="letter-spacing-slider" className="text-xs font-medium text-neutral-700">
                    Letter Spacing
                  </label>
                  <span className="text-xs font-studio-mono text-neutral-500">{state.letterSpacing} px</span>
                </div>
                <input
                  id="letter-spacing-slider"
                  type="range"
                  min={-4}
                  max={14}
                  step={0.5}
                  value={state.letterSpacing}
                  onChange={(e) => onChange({ letterSpacing: Number(e.target.value) })}
                  className="w-full studio-slider"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'icon' && (
          <>
            <div className="space-y-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={iconQuery}
                  onChange={(e) => setIconQuery(e.target.value)}
                  placeholder="Search symbols..."
                  aria-label="Search symbols"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-neutral-200 rounded-lg text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ICON_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setIconCategory(cat)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      iconCategory === cat
                        ? 'bg-neutral-900 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredIcons.length === 0 ? (
              <div className="py-8 text-center text-xs text-neutral-500 border border-dashed border-neutral-200 rounded-lg">
                No symbols match "{iconQuery}".
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {filteredIcons.map((icon) => {
                  const selected = state.iconId === icon.id;
                  return (
                    <button
                      key={icon.id}
                      type="button"
                      onClick={() => onChange({ iconId: icon.id })}
                      title={icon.name}
                      className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-lg border transition-colors ${
                        selected
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {renderIconSvgNodes(icon.path)}
                      </svg>
                      <span className="text-[11px] truncate max-w-full">{icon.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="h-px bg-neutral-100" />

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="icon-size-slider" className="text-xs font-medium text-neutral-700">
                    Symbol Size
                  </label>
                  <span className="text-xs font-studio-mono text-neutral-500">{state.iconSize} px</span>
                </div>
                <input
                  id="icon-size-slider"
                  type="range"
                  min={20}
                  max={110}
                  step={1}
                  value={state.iconSize}
                  onChange={(e) => onChange({ iconSize: Number(e.target.value) })}
                  className="w-full studio-slider"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="icon-stroke-slider" className="text-xs font-medium text-neutral-700">
                    Stroke Weight
                  </label>
                  <span className="text-xs font-studio-mono text-neutral-500">{state.iconStrokeWidth} px</span>
                </div>
                <input
                  id="icon-stroke-slider"
                  type="range"
                  min={1}
                  max={3.5}
                  step={0.25}
                  value={state.iconStrokeWidth}
                  onChange={(e) => onChange({ iconStrokeWidth: Number(e.target.value) })}
                  className="w-full studio-slider"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="icon-rotation-slider" className="text-xs font-medium text-neutral-700">
                    Rotation
                  </label>
                  <span className="text-xs font-studio-mono text-neutral-500">{state.iconRotation}°</span>
                </div>
                <input
                  id="icon-rotation-slider"
                  type="range"
                  min={-180}
                  max={180}
                  step={5}
                  value={state.iconRotation}
                  onChange={(e) => onChange({ iconRotation: Number(e.target.value) })}
                  className="w-full studio-slider"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'layout' && (
          <>
            <div className="space-y-3">
              <span className="block text-xs font-medium text-neutral-700">Lockup Arrangement</span>
              <div className="grid grid-cols-2 gap-2">
                {LAYOUT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ layout: opt.id })}
                    className={`py-2.5 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      state.layout === opt.id
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            <div className="space-y-3">
              <span className="block text-xs font-medium text-neutral-700">Container Shape</span>
              <div className="grid grid-cols-2 gap-2">
                {BADGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ badgeShape: opt.id })}
                    className={`py-2.5 px-3 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      state.badgeShape === opt.id
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="gap-slider" className="text-xs font-medium text-neutral-700">
                  Symbol-to-Wordmark Gap
                </label>
                <span className="text-xs font-studio-mono text-neutral-500">{state.gap} px</span>
              </div>
              <input
                id="gap-slider"
                type="range"
                min={6}
                max={64}
                step={2}
                value={state.gap}
                onChange={(e) => onChange({ gap: Number(e.target.value) })}
                className="w-full studio-slider"
              />
            </div>
          </>
        )}

        {activeTab === 'color' && (
          <>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-neutral-700">Curated Palettes</span>
                <button
                  type="button"
                  onClick={handleSwapColors}
                  className="text-xs font-medium text-neutral-600 hover:text-neutral-900 underline underline-offset-4"
                >
                  Invert Contrast
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() =>
                      onChange({
                        bgColor: palette.bgColor,
                        badgeColor: palette.badgeColor,
                        iconColor: palette.iconColor,
                        textColor: palette.textColor,
                        taglineColor: palette.taglineColor,
                      })
                    }
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-neutral-200 hover:border-neutral-400 bg-white transition-colors text-left"
                  >
                    <span className="text-xs font-medium text-neutral-800 truncate">{palette.name}</span>
                    <div className="flex items-center -space-x-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-black/10"
                        style={{ backgroundColor: palette.bgColor }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/10"
                        style={{ backgroundColor: palette.badgeColor }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-black/10"
                        style={{ backgroundColor: palette.textColor }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-neutral-100" />

            <div className="space-y-3">
              <span className="block text-xs font-medium text-neutral-700">Fine-Tune Channels</span>
              {(
                [
                  { key: 'bgColor', label: 'Canvas Background' },
                  { key: 'badgeColor', label: 'Container Fill' },
                  { key: 'iconColor', label: 'Symbol Stroke' },
                  { key: 'textColor', label: 'Brand Wordmark' },
                  { key: 'taglineColor', label: 'Tagline' },
                ] as { key: keyof Pick<LogoState, 'bgColor' | 'badgeColor' | 'iconColor' | 'textColor' | 'taglineColor'>; label: string }[]
              ).map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-700">{label}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={state[key].toUpperCase()}
                      onChange={(e) => onChange({ [key]: e.target.value })}
                      aria-label={`${label} hex value`}
                      className="w-20 px-2 py-1 text-xs font-studio-mono bg-neutral-50 border border-neutral-200 rounded text-neutral-800 uppercase focus:outline-none focus:border-neutral-900"
                    />
                    <input
                      type="color"
                      value={state[key]}
                      onChange={(e) => onChange({ [key]: e.target.value })}
                      aria-label={`${label} color picker`}
                      className="w-7 h-7 rounded border border-neutral-200 cursor-pointer bg-transparent p-0.5"
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
