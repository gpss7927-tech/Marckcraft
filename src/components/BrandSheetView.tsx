import React from 'react';
import { ICONS } from '../data/icons';
import { LogoState } from '../types/logo';
import { LogoSvgRenderer, renderIconSvgNodes } from './LogoSvgRenderer';

interface BrandSheetViewProps {
  state: LogoState;
  onBackToEditor: () => void;
}

export const BrandSheetView: React.FC<BrandSheetViewProps> = ({ state, onBackToEditor }) => {
  const iconObj = ICONS.find((i) => i.id === state.iconId) || ICONS[0];

  const invertedState: LogoState = {
    ...state,
    bgColor: '#111214',
    textColor: '#F5F5F3',
    taglineColor: '#9A9B9F',
    badgeColor: state.badgeColor === '#141413' || state.badgeColor === '#111214' ? '#FFFFFF' : state.badgeColor,
    iconColor: state.badgeColor === '#141413' || state.badgeColor === '#111214' ? '#111214' : state.iconColor,
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#F6F6F4] p-6 md:p-10">
      <div className="max-w-[1160px] mx-auto space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-studio-display font-semibold text-neutral-900 tracking-tight">
              Brand Identity Sheet
            </h1>
            <p className="text-sm text-neutral-500 mt-1">
              Live vector applications across light, dark, mobile icon, and print surfaces.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToEditor}
            className="px-4 py-2 text-xs font-medium text-neutral-900 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0"
          >
            Return to Editor
          </button>
        </div>

        {/* Primary Lockups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full">
              <LogoSvgRenderer state={state} />
            </div>
            <div className="px-4 py-3 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
              <span>Primary Surface</span>
              <span className="font-studio-mono">{state.bgColor.toUpperCase()}</span>
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
            <div className="aspect-[4/3] w-full">
              <LogoSvgRenderer state={invertedState} />
            </div>
            <div className="px-4 py-3 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
              <span>Dark Mode Inversion</span>
              <span className="font-studio-mono">#111214</span>
            </div>
          </div>
        </div>

        {/* Collateral & Scale Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* App Icons & Favicons */}
          <div className="bg-white border border-neutral-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-semibold text-neutral-900">App Icon & Favicon Scale</h2>
              <p className="text-xs text-neutral-500 mt-1">
                Legibility verification at 64px, 40px, and 24px.
              </p>
            </div>
            <div className="flex items-end gap-5 py-6">
              {[64, 40, 24].map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <div
                    className="flex items-center justify-center rounded-xl border border-black/10"
                    style={{
                      width: size,
                      height: size,
                      backgroundColor: state.badgeShape === 'none' ? state.bgColor : state.badgeColor,
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      style={{ width: size * 0.52, height: size * 0.52 }}
                      fill="none"
                      stroke={state.iconColor}
                      strokeWidth={state.iconStrokeWidth}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transform={`rotate(${state.iconRotation})`}
                    >
                      {renderIconSvgNodes(iconObj.path)}
                    </svg>
                  </div>
                  <span className="text-[11px] font-studio-mono text-neutral-500">{size}px</span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-neutral-100 text-xs text-neutral-500">
              Symbol: {iconObj.name}
            </div>
          </div>

          {/* Stationery Card Mockup */}
          <div className="lg:col-span-2 bg-white border border-neutral-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-neutral-900">Stationery & Web Header</h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Proportional lockup in horizontal navigation and card contexts.
                </p>
              </div>
              <span className="text-xs font-studio-mono text-neutral-500">3.5 × 2 in</span>
            </div>

            <div className="rounded-lg border border-neutral-200 overflow-hidden">
              {/* Simulated Header Bar */}
              <div
                className="px-6 py-4 flex items-center justify-between border-b border-neutral-200/60"
                style={{ backgroundColor: state.bgColor }}
              >
                <div className="flex items-center gap-2.5">
                  {state.layout !== 'textOnly' && (
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center"
                      style={{
                        backgroundColor: state.badgeShape === 'none' ? 'transparent' : state.badgeColor,
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        fill="none"
                        stroke={state.iconColor}
                        strokeWidth={state.iconStrokeWidth}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {renderIconSvgNodes(iconObj.path)}
                      </svg>
                    </div>
                  )}
                  <span
                    className="text-base tracking-tight"
                    style={{
                      fontFamily: `'${state.fontFamily}', sans-serif`,
                      fontWeight: state.fontWeight,
                      color: state.textColor,
                    }}
                  >
                    {state.uppercase ? state.brandName.toUpperCase() : state.brandName}
                  </span>
                </div>
                <div className="flex items-center gap-5 text-xs" style={{ color: state.taglineColor }}>
                  <span>Product</span>
                  <span>Journal</span>
                  <span>Contact</span>
                </div>
              </div>

              {/* Simulated Business Card Body */}
              <div className="bg-neutral-50 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Claire Lindholm</p>
                  <p className="text-xs text-neutral-500">Creative Director</p>
                </div>
                <div className="text-xs text-neutral-500 font-studio-mono sm:text-right">
                  <p>hello@{(state.brandName || 'brand').toLowerCase().replace(/[^a-z0-9]/g, '')}.studio</p>
                  <p>+1 (415) 555-0194</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
