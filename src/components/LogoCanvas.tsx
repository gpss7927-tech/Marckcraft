import React from 'react';
import { Grid, Layers, Redo2, RotateCcw, Shuffle, Undo2, ZoomIn, ZoomOut } from 'lucide-react';
import { LogoState } from '../types/logo';
import { getContrastRatio } from '../utils/logoExport';
import { LogoSvgRenderer } from './LogoSvgRenderer';

interface LogoCanvasProps {
  state: LogoState;
  transparentPreview: boolean;
  onToggleTransparent: () => void;
  showGuides: boolean;
  onToggleGuides: () => void;
  zoom: number;
  onZoomChange: (nextZoom: number) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onRandomize: () => void;
  onReset: () => void;
}

export const LogoCanvas: React.FC<LogoCanvasProps> = ({
  state,
  transparentPreview,
  onToggleTransparent,
  showGuides,
  onToggleGuides,
  zoom,
  onZoomChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onRandomize,
  onReset,
}) => {
  const contrastRatio = getContrastRatio(state.textColor, state.bgColor);
  const contrastLabel =
    contrastRatio === null
      ? '—'
      : contrastRatio >= 7
      ? `${contrastRatio.toFixed(1)}:1 AAA`
      : contrastRatio >= 4.5
      ? `${contrastRatio.toFixed(1)}:1 AA`
      : `${contrastRatio.toFixed(1)}:1 Low`;

  const contrastTone =
    contrastRatio === null
      ? 'text-neutral-500'
      : contrastRatio >= 4.5
      ? 'text-emerald-700'
      : 'text-amber-700';

  return (
    <div className="flex flex-col flex-1 min-w-0 h-full">
      {/* Canvas Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-white border-b border-neutral-200">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleGuides}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
              showGuides
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Guides</span>
          </button>

          <button
            type="button"
            onClick={onToggleTransparent}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
              transparentPreview
                ? 'bg-neutral-900 text-white border-neutral-900'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Transparent</span>
          </button>

          <div className="flex items-center border border-neutral-200 rounded-md bg-white overflow-hidden">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              aria-label="Undo"
              title="Undo"
              className="p-1.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-4 bg-neutral-200" />
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              aria-label="Redo"
              title="Redo"
              className="p-1.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center border border-neutral-200 rounded-md bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => onZoomChange(Math.max(0.6, Number((zoom - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="p-1.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2.5 text-xs font-studio-mono text-neutral-700 select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => onZoomChange(Math.min(1.45, Number((zoom + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="p-1.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRandomize}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-white border border-neutral-200 rounded-md hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Shuffle Style</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-white border border-neutral-200 rounded-md hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Artboard Stage */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10 overflow-auto bg-[#F0F0EC]">
        <div
          className={`relative w-full max-w-[800px] aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200/90 shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-out ${
            transparentPreview ? 'checkerboard-bg' : 'bg-white'
          }`}
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <LogoSvgRenderer
            state={state}
            transparent={transparentPreview}
            showGuides={showGuides}
          />
        </div>
      </div>

      {/* Precision Artboard Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-2.5 bg-white border-t border-neutral-200 text-xs text-neutral-500">
        <div className="flex items-center gap-3">
          <span className="font-studio-mono">800 × 600 px</span>
          <span aria-hidden="true">·</span>
          <span>{state.fontFamily}</span>
          <span aria-hidden="true">·</span>
          <span className="font-studio-mono">{state.fontSize}px / {state.fontWeight}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Text Contrast:</span>
          <span className={`font-studio-mono font-medium ${contrastTone}`}>{contrastLabel}</span>
        </div>
      </div>
    </div>
  );
};
