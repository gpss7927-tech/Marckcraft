import React, { useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { LogoState } from '../types/logo';
import { buildSvgMarkup, downloadPNG, downloadSVG } from '../utils/logoExport';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: LogoState;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, state }) => {
  const [scale, setScale] = useState<1 | 2 | 4>(2);
  const [transparent, setTransparent] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedSvg, setCopiedSvg] = useState(false);

  if (!isOpen) return null;

  const handlePngExport = async () => {
    setIsExporting(true);
    try {
      await downloadPNG(state, transparent, scale);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSvgExport = () => {
    downloadSVG(state, transparent);
  };

  const handleCopySvg = async () => {
    const markup = buildSvgMarkup(state, transparent);
    await navigator.clipboard.writeText(markup);
    setCopiedSvg(true);
    setTimeout(() => setCopiedSvg(false), 2000);
  };

  const outW = 800 * scale;
  const outH = 600 * scale;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <h2 id="export-modal-title" className="text-base font-semibold text-neutral-900">
            Export Brand Assets
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="p-1 text-neutral-500 hover:text-neutral-900 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Background Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-900">Transparent Background</p>
              <p className="text-xs text-neutral-500">Omit canvas fill for overlays and dark surfaces</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={transparent}
              onClick={() => setTransparent(!transparent)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                transparent ? 'bg-neutral-900' : 'bg-neutral-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  transparent ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="h-px bg-neutral-100" />

          {/* PNG Scale Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-900">Raster PNG Resolution</span>
              <span className="text-xs font-studio-mono text-neutral-500">
                {outW} × {outH} px
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 4] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScale(s)}
                  className={`py-2 px-3 text-xs font-studio-mono rounded-lg border transition-colors ${
                    scale === s
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  {s}x ({800 * s}w)
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              disabled={isExporting}
              onClick={handlePngExport}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 disabled:opacity-60 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? 'Rendering PNG...' : `Download PNG (${scale}x)`}</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleSvgExport}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-neutral-900 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG</span>
              </button>

              <button
                type="button"
                onClick={handleCopySvg}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-neutral-900 bg-white border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                {copiedSvg ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSvg ? 'Copied SVG' : 'Copy SVG Code'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
