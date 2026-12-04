export type LogoLayout = 'top' | 'left' | 'right' | 'textOnly' | 'iconOnly';

export type BadgeShape = 'none' | 'circle' | 'rounded' | 'square';

export type IconCategory = 'All' | 'Geometric' | 'Tech' | 'Nature' | 'Craft' | 'Commerce';

export interface LogoState {
  brandName: string;
  tagline: string;
  uppercase: boolean;
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  letterSpacing: number;
  layout: LogoLayout;
  badgeShape: BadgeShape;
  badgeColor: string;
  iconSize: number;
  gap: number;
  iconId: string;
  iconRotation: number;
  iconStrokeWidth: number;
  iconColor: string;
  textColor: string;
  taglineColor: string;
  bgColor: string;
}

export interface LayoutMetrics {
  W: number;
  H: number;
  brandText: string;
  hasTagline: boolean;
  iconBoxSize: number;
  iconX: number;
  iconY: number;
  textX: number;
  textY: number;
  textAnchor: 'middle' | 'start';
}

export interface IconDefinition {
  id: string;
  name: string;
  category: Exclude<IconCategory, 'All'>;
  path: string;
}

export interface LogoFontOption {
  family: string;
  category: 'Sans' | 'Serif' | 'Display' | 'Mono';
  weights: string[];
}

export interface ColorPalette {
  id: string;
  name: string;
  bgColor: string;
  badgeColor: string;
  iconColor: string;
  textColor: string;
  taglineColor: string;
}

export interface LogoPreset {
  id: string;
  name: string;
  industry: string;
  state: LogoState;
}
