import { useCallback, useEffect, useState } from 'react';
import { BrandSheetView } from './components/BrandSheetView';
import { ExportModal } from './components/ExportModal';
import { InspectorPanel } from './components/InspectorPanel';
import { LogoCanvas } from './components/LogoCanvas';
import { TemplatesView } from './components/TemplatesView';
import { ICONS } from './data/icons';
import { COLOR_PALETTES, DEFAULT_LOGO_STATE, LOGO_FONTS } from './data/presets';
import { BadgeShape, LogoLayout, LogoState } from './types/logo';
import { ensureFontsLoaded } from './utils/logoExport';

type StudioView = 'editor' | 'sheet' | 'templates';

const STORAGE_KEY = 'markcraft_studio_state_v1';

function loadInitialState(): LogoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LOGO_STATE;
    const parsed = JSON.parse(raw) as Partial<LogoState>;
    return { ...DEFAULT_LOGO_STATE, ...parsed };
  } catch {
    return DEFAULT_LOGO_STATE;
  }
}

export default function App() {
  const [history, setHistory] = useState<{ past: LogoState[]; present: LogoState; future: LogoState[] }>(() => ({
    past: [],
    present: loadInitialState(),
    future: [],
  }));
  const [activeView, setActiveView] = useState<StudioView>('editor');
  const [transparentPreview, setTransparentPreview] = useState(false);
  const [showGuides, setShowGuides] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [exportOpen, setExportOpen] = useState(false);
  const [, setFontLoadTick] = useState(0);

  const state = history.present;

  // Ensure Google Fonts are loaded so Canvas measureTextWidth computes exact widths
  useEffect(() => {
    let active = true;
    ensureFontsLoaded(state).then(() => {
      if (active) {
        setFontLoadTick((t) => t + 1);
      }
    });
    return () => {
      active = false;
    };
  }, [state.fontFamily, state.fontWeight, state.fontSize]);

  // Persist current workspace state locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const commitState = useCallback((next: LogoState) => {
    setHistory((prev) => ({
      past: [...prev.past.slice(-39), prev.present],
      present: next,
      future: [],
    }));
  }, []);

  const handlePatch = useCallback(
    (patch: Partial<LogoState>) => {
      commitState({ ...state, ...patch });
    },
    [commitState, state]
  );

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.past.length === 0) return prev;
      const previous = prev.past[prev.past.length - 1];
      return {
        past: prev.past.slice(0, -1),
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const handleRedo = useCallback(() => {
    setHistory((prev) => {
      if (prev.future.length === 0) return prev;
      const next = prev.future[0];
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: prev.future.slice(1),
      };
    });
  }, []);

  // Keyboard Undo / Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const handleRandomize = () => {
    const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
    const font = LOGO_FONTS[Math.floor(Math.random() * LOGO_FONTS.length)];
    const icon = ICONS[Math.floor(Math.random() * ICONS.length)];
    const layouts: LogoLayout[] = ['left', 'top', 'right'];
    const shapes: BadgeShape[] = ['circle', 'rounded', 'square', 'none'];
    const nextLayout = layouts[Math.floor(Math.random() * layouts.length)];
    const nextShape = shapes[Math.floor(Math.random() * shapes.length)];
    const weight = font.weights.includes('700') ? '700' : font.weights[font.weights.length - 1];

    commitState({
      ...state,
      fontFamily: font.family,
      fontWeight: weight,
      iconId: icon.id,
      iconRotation: 0,
      layout: nextLayout,
      badgeShape: nextShape,
      bgColor: palette.bgColor,
      badgeColor: palette.badgeColor,
      iconColor: nextShape === 'none' ? palette.badgeColor : palette.iconColor,
      textColor: palette.textColor,
      taglineColor: palette.taglineColor,
    });
  };

  const handleReset = () => {
    commitState(DEFAULT_LOGO_STATE);
    setTransparentPreview(false);
    setZoom(1);
  };

  const handleSelectTemplate = (templateState: LogoState) => {
    commitState(templateState);
    setActiveView('editor');
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#F6F6F4] text-neutral-900">
      {/* 3-Zone Top Bar */}
      <header className="flex items-center justify-between gap-8 px-6 py-3.5 bg-white border-b border-neutral-200 shrink-0">
        <button
          type="button"
          onClick={() => setActiveView('editor')}
          className="text-lg font-studio-display font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          Markcraft
        </button>

        <nav className="flex items-center gap-6 text-sm font-medium">
          {(
            [
              { id: 'editor', label: 'Editor' },
              { id: 'sheet', label: 'Brand Sheet' },
              { id: 'templates', label: 'Templates' },
            ] as { id: StudioView; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
                activeView === item.id
                  ? 'text-neutral-900 border-neutral-900'
                  : 'text-neutral-500 border-transparent hover:text-neutral-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="px-4 py-2 text-xs font-medium text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            Export Logo
          </button>
        </div>
      </header>

      {/* Active Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {activeView === 'editor' && (
          <>
            <InspectorPanel state={state} onChange={handlePatch} />
            <LogoCanvas
              state={state}
              transparentPreview={transparentPreview}
              onToggleTransparent={() => setTransparentPreview((v) => !v)}
              showGuides={showGuides}
              onToggleGuides={() => setShowGuides((v) => !v)}
              zoom={zoom}
              onZoomChange={setZoom}
              canUndo={history.past.length > 0}
              canRedo={history.future.length > 0}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onRandomize={handleRandomize}
              onReset={handleReset}
            />
          </>
        )}

        {activeView === 'sheet' && (
          <BrandSheetView state={state} onBackToEditor={() => setActiveView('editor')} />
        )}

        {activeView === 'templates' && <TemplatesView onSelectPreset={handleSelectTemplate} />}
      </main>

      <ExportModal isOpen={exportOpen} onClose={() => setExportOpen(false)} state={state} />
    </div>
  );
}
