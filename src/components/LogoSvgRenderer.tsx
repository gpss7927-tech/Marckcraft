import React from 'react';
import { ICONS } from '../data/icons';
import { LogoState } from '../types/logo';
import { getLayoutMetrics } from '../utils/logoExport';

interface LogoSvgRendererProps {
  state: LogoState;
  transparent?: boolean;
  showGuides?: boolean;
  className?: string;
}

function parseAttributes(attrString: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const regex = /([a-zA-Z0-9-]+)="([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(attrString)) !== null) {
    attrs[match[1]] = match[2];
  }
  return attrs;
}

export function renderIconSvgNodes(pathMarkup: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tagRegex = /<(path|circle|rect|polygon|polyline|line|ellipse)\s+([^>]*?)\s*\/>/g;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tagRegex.exec(pathMarkup)) !== null) {
    const tag = match[1];
    const attrs = parseAttributes(match[2]);
    const key = `${tag}-${idx++}`;

    if (tag === 'path') {
      nodes.push(<path key={key} d={attrs.d} />);
    } else if (tag === 'circle') {
      nodes.push(<circle key={key} cx={attrs.cx} cy={attrs.cy} r={attrs.r} />);
    } else if (tag === 'rect') {
      nodes.push(
        <rect
          key={key}
          x={attrs.x}
          y={attrs.y}
          width={attrs.width}
          height={attrs.height}
          rx={attrs.rx}
          ry={attrs.ry}
        />
      );
    } else if (tag === 'polygon') {
      nodes.push(<polygon key={key} points={attrs.points} />);
    } else if (tag === 'polyline') {
      nodes.push(<polyline key={key} points={attrs.points} />);
    } else if (tag === 'line') {
      nodes.push(<line key={key} x1={attrs.x1} y1={attrs.y1} x2={attrs.x2} y2={attrs.y2} />);
    } else if (tag === 'ellipse') {
      nodes.push(
        <ellipse
          key={key}
          cx={attrs.cx}
          cy={attrs.cy}
          rx={attrs.rx}
          ry={attrs.ry}
          transform={attrs.transform}
        />
      );
    }
  }
  return nodes;
}

export const LogoSvgRenderer: React.FC<LogoSvgRendererProps> = ({
  state,
  transparent = false,
  showGuides = false,
  className = 'w-full h-full',
}) => {
  const m = getLayoutMetrics(state);
  const iconObj = ICONS.find((i) => i.id === state.iconId) || ICONS[0];
  const iconScale = state.iconSize / 24;
  const half = m.iconBoxSize / 2;
  const taglineY = m.textY + state.fontSize * 0.6 + 8;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${m.W} ${m.H}`}
      className={className}
      role="img"
      aria-label={`${state.brandName || 'Brand'} logo preview`}
    >
      {!transparent && <rect width={m.W} height={m.H} fill={state.bgColor} />}

      {showGuides && (
        <g opacity={0.22} pointerEvents="none">
          <rect
            x={48}
            y={48}
            width={m.W - 96}
            height={m.H - 96}
            fill="none"
            stroke="#64748B"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
          <line x1={m.W / 2} y1={0} x2={m.W / 2} y2={m.H} stroke="#64748B" strokeWidth={0.75} strokeDasharray="3 5" />
          <line x1={0} y1={m.H / 2} x2={m.W} y2={m.H / 2} stroke="#64748B" strokeWidth={0.75} strokeDasharray="3 5" />
        </g>
      )}

      {state.layout !== 'textOnly' && (
        <>
          {state.badgeShape === 'circle' && (
            <circle cx={m.iconX} cy={m.iconY} r={half} fill={state.badgeColor} />
          )}
          {state.badgeShape === 'rounded' && (
            <rect
              x={m.iconX - half}
              y={m.iconY - half}
              width={m.iconBoxSize}
              height={m.iconBoxSize}
              rx={m.iconBoxSize * 0.24}
              fill={state.badgeColor}
            />
          )}
          {state.badgeShape === 'square' && (
            <rect
              x={m.iconX - half}
              y={m.iconY - half}
              width={m.iconBoxSize}
              height={m.iconBoxSize}
              rx={4}
              fill={state.badgeColor}
            />
          )}

          <g
            transform={`translate(${m.iconX}, ${m.iconY}) rotate(${state.iconRotation}) scale(${iconScale}) translate(-12, -12)`}
            fill="none"
            stroke={state.iconColor}
            strokeWidth={state.iconStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {renderIconSvgNodes(iconObj.path)}
          </g>
        </>
      )}

      {state.layout !== 'iconOnly' && (
        <>
          <text
            x={m.textX}
            y={m.textY}
            textAnchor={m.textAnchor}
            fill={state.textColor}
            fontFamily={`'${state.fontFamily}', sans-serif`}
            fontSize={state.fontSize}
            fontWeight={state.fontWeight}
            letterSpacing={`${state.letterSpacing}px`}
          >
            {m.brandText}
          </text>
          {m.hasTagline && (
            <text
              x={m.textX}
              y={taglineY}
              textAnchor={m.textAnchor}
              fill={state.taglineColor}
              fontFamily="'Inter', sans-serif"
              fontSize={14}
              fontWeight={600}
              letterSpacing="3.5px"
            >
              {state.tagline.toUpperCase()}
            </text>
          )}
        </>
      )}
    </svg>
  );
};
