import { ICONS } from '../data/icons';
import { LayoutMetrics, LogoState } from '../types/logo';

let measureCanvas: HTMLCanvasElement | null = null;

function getMeasureContext(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!measureCanvas) {
    measureCanvas = document.createElement('canvas');
  }
  return measureCanvas.getContext('2d');
}

/**
 * Exact text width measurement using Canvas.
 */
export function measureTextWidth(
  text: string,
  fontFamily: string,
  fontSize: number,
  fontWeight: string,
  letterSpacing: number
): number {
  const ctx = getMeasureContext();
  if (!ctx) {
    return text.length * fontSize * 0.55 + Math.max(0, text.length - 1) * letterSpacing;
  }

  ctx.font = `${fontWeight} ${fontSize}px "${fontFamily}", sans-serif`;
  if ('letterSpacing' in ctx) {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${letterSpacing}px`;
  }
  const metrics = ctx.measureText(text);
  const extraSpacing = 'letterSpacing' in ctx ? 0 : Math.max(0, text.length - 1) * letterSpacing;
  return metrics.width + extraSpacing;
}

/**
 * Compute exact coordinates used by both SVG preview and Canvas PNG export.
 */
export function getLayoutMetrics(state: LogoState): LayoutMetrics {
  const W = 800;
  const H = 600;
  const cx = W / 2;
  const cy = H / 2;
  const brandText = state.uppercase ? state.brandName.toUpperCase() : state.brandName;
  const hasTagline = state.tagline.trim().length > 0;
  const textWidth =
    state.layout === 'iconOnly'
      ? 0
      : Math.max(
          measureTextWidth(brandText, state.fontFamily, state.fontSize, state.fontWeight, state.letterSpacing),
          hasTagline ? measureTextWidth(state.tagline.toUpperCase(), 'Inter', 14, '600', 3.5) : 0
        );
  const badgePad = state.badgeShape === 'none' ? 0 : 28;
  const iconBoxSize = state.iconSize + badgePad;

  let iconX = cx;
  let iconY = cy;
  let textX = cx;
  let textY = cy;
  let textAnchor: 'middle' | 'start' = 'middle';

  if (state.layout === 'top') {
    const totalH = iconBoxSize + state.gap + state.fontSize + (hasTagline ? 26 : 0);
    iconY = cy - totalH / 2 + iconBoxSize / 2;
    textY = iconY + iconBoxSize / 2 + state.gap + state.fontSize * 0.78;
  } else if (state.layout === 'left') {
    const totalW = iconBoxSize + state.gap + textWidth;
    iconX = cx - totalW / 2 + iconBoxSize / 2;
    textX = iconX + iconBoxSize / 2 + state.gap;
    textY = cy + (hasTagline ? -4 : state.fontSize * 0.32);
    textAnchor = 'start';
  } else if (state.layout === 'right') {
    const totalW = iconBoxSize + state.gap + textWidth;
    textX = cx - totalW / 2;
    iconX = textX + textWidth + state.gap + iconBoxSize / 2;
    textY = cy + (hasTagline ? -4 : state.fontSize * 0.32);
    textAnchor = 'start';
  } else if (state.layout === 'textOnly') {
    textY = cy + (hasTagline ? -4 : state.fontSize * 0.32);
  }

  return { W, H, brandText, hasTagline, iconBoxSize, iconX, iconY, textX, textY, textAnchor };
}

export function triggerDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getSafeFilename(brandName: string): string {
  const cleaned = brandName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return cleaned || 'markcraft-logo';
}

export function buildBadgeSvg(state: LogoState, m: LayoutMetrics): string {
  const half = m.iconBoxSize / 2;
  if (state.badgeShape === 'circle') {
    return `<circle cx="${m.iconX}" cy="${m.iconY}" r="${half}" fill="${state.badgeColor}" />`;
  }
  if (state.badgeShape === 'rounded') {
    return `<rect x="${m.iconX - half}" y="${m.iconY - half}" width="${m.iconBoxSize}" height="${m.iconBoxSize}" rx="${m.iconBoxSize * 0.24}" fill="${state.badgeColor}" />`;
  }
  if (state.badgeShape === 'square') {
    return `<rect x="${m.iconX - half}" y="${m.iconY - half}" width="${m.iconBoxSize}" height="${m.iconBoxSize}" rx="4" fill="${state.badgeColor}" />`;
  }
  return '';
}

export function buildSvgMarkup(state: LogoState, transparent = false): string {
  const m = getLayoutMetrics(state);
  const iconObj = ICONS.find((i) => i.id === state.iconId) || ICONS[0];
  const iconScale = state.iconSize / 24;
  const bgRect = transparent ? '' : `<rect width="${m.W}" height="${m.H}" fill="${state.bgColor}" />`;

  let iconGroup = '';
  if (state.layout !== 'textOnly') {
    const badgeSVG = buildBadgeSvg(state, m);
    iconGroup = `
  ${badgeSVG}
  <g transform="translate(${m.iconX}, ${m.iconY}) rotate(${state.iconRotation}) scale(${iconScale}) translate(-12, -12)"
     fill="none" stroke="${state.iconColor}" stroke-width="${state.iconStrokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    ${iconObj.path}
  </g>`;
  }

  let textGroup = '';
  if (state.layout !== 'iconOnly') {
    const taglineY = m.textY + state.fontSize * 0.6 + 8;
    const brandXml = escapeXml(m.brandText);
    const taglineXml = escapeXml(state.tagline.toUpperCase());
    textGroup = `
  <text x="${m.textX}" y="${m.textY}" text-anchor="${m.textAnchor}" fill="${state.textColor}"
        font-family="'${state.fontFamily}', sans-serif" font-size="${state.fontSize}" font-weight="${state.fontWeight}" letter-spacing="${state.letterSpacing}px">${brandXml}</text>${
      m.hasTagline
        ? `\n  <text x="${m.textX}" y="${taglineY}" text-anchor="${m.textAnchor}" fill="${state.taglineColor}"
        font-family="'Inter', sans-serif" font-size="14" font-weight="600" letter-spacing="3.5px">${taglineXml}</text>`
        : ''
    }`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${m.W}" height="${m.H}" viewBox="0 0 ${m.W} ${m.H}">${bgRect ? `\n  ${bgRect}` : ''}${iconGroup}${textGroup}\n</svg>`;
}

export async function ensureFontsLoaded(state: LogoState): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  try {
    await Promise.all([
      document.fonts.load(`${state.fontWeight} ${state.fontSize}px "${state.fontFamily}"`),
      document.fonts.load(`600 14px "Inter"`),
    ]);
    await document.fonts.ready;
  } catch {
    await document.fonts.ready;
  }
}

/**
 * High-DPI PNG Export preserving loaded Google Fonts via Canvas text rendering.
 */
export async function downloadPNG(state: LogoState, transparent = false, scale = 2): Promise<void> {
  await ensureFontsLoaded(state);
  const m = getLayoutMetrics(state);
  const canvas = document.createElement('canvas');
  canvas.width = m.W * scale;
  canvas.height = m.H * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(scale, scale);

  // 1. Background
  if (!transparent) {
    ctx.fillStyle = state.bgColor;
    ctx.fillRect(0, 0, m.W, m.H);
  }

  // 2. Badge + Icon (rendered via SVG Image)
  if (state.layout !== 'textOnly') {
    const iconObj = ICONS.find((i) => i.id === state.iconId) || ICONS[0];
    const badgeSVG = buildBadgeSvg(state, m);
    const iconScale = state.iconSize / 24;
    const iconOnlySvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${m.W}" height="${m.H}" viewBox="0 0 ${m.W} ${m.H}">
        ${badgeSVG}
        <g transform="translate(${m.iconX}, ${m.iconY}) rotate(${state.iconRotation}) scale(${iconScale}) translate(-12, -12)"
           fill="none" stroke="${state.iconColor}" stroke-width="${state.iconStrokeWidth}" stroke-linecap="round" stroke-linejoin="round">
          ${iconObj.path}
        </g>
      </svg>`;

    await new Promise<void>((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(new Blob([iconOnlySvg], { type: 'image/svg+xml;charset=utf-8' }));
      img.onload = () => {
        ctx.drawImage(img, 0, 0, m.W, m.H);
        URL.revokeObjectURL(url);
        resolve();
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  // 3. Brand & Tagline Text (rendered directly with loaded Google Fonts)
  if (state.layout !== 'iconOnly') {
    ctx.textAlign = m.textAnchor === 'start' ? 'left' : 'center';
    ctx.fillStyle = state.textColor;
    ctx.font = `${state.fontWeight} ${state.fontSize}px "${state.fontFamily}", sans-serif`;
    if ('letterSpacing' in ctx) {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${state.letterSpacing}px`;
    }
    ctx.fillText(m.brandText, m.textX, m.textY);

    if (m.hasTagline) {
      const taglineY = m.textY + state.fontSize * 0.6 + 8;
      ctx.fillStyle = state.taglineColor;
      ctx.font = `600 14px "Inter", sans-serif`;
      if ('letterSpacing' in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `3.5px`;
      }
      ctx.fillText(state.tagline.toUpperCase(), m.textX, taglineY);
    }
  }

  const baseName = getSafeFilename(state.brandName);
  triggerDownload(
    canvas.toDataURL('image/png'),
    `${baseName}-logo${transparent ? '-transparent' : ''}-${scale}x.png`
  );
}

export function downloadSVG(state: LogoState, transparent = false): void {
  const svgMarkup = buildSvgMarkup(state, transparent);
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const baseName = getSafeFilename(state.brandName);
  triggerDownload(url, `${baseName}-logo${transparent ? '-transparent' : ''}.svg`);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return [r, g, b];
  }
  return null;
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number | null {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return null;
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}
