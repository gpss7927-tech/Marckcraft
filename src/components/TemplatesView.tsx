import React from 'react';
import { LOGO_PRESETS } from '../data/presets';
import { LogoState } from '../types/logo';
import { LogoSvgRenderer } from './LogoSvgRenderer';

interface TemplatesViewProps {
  onSelectPreset: (state: LogoState) => void;
}

export const TemplatesView: React.FC<TemplatesViewProps> = ({ onSelectPreset }) => {
  return (
    <div className="flex-1 overflow-y-auto bg-[#F6F6F4] p-6 md:p-10">
      <div className="max-w-[1160px] mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-studio-display font-semibold text-neutral-900 tracking-tight">
            Starter Templates
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Select any curated brand mark to load its typography, geometry, and palette into the editor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOGO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset.state)}
              className="group text-left bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-neutral-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-neutral-200">
                <LogoSvgRenderer
                  state={preset.state}
                  className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{preset.name}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {preset.industry} · {preset.state.fontFamily}
                  </p>
                </div>
                <span className="text-xs font-medium text-neutral-700 group-hover:text-neutral-900 whitespace-nowrap shrink-0">
                  Use Template →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
