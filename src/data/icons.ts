import { IconDefinition } from '../types/logo';

export const ICONS: IconDefinition[] = [
  // Geometric
  {
    id: 'prism',
    name: 'Prism',
    category: 'Geometric',
    path: '<polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" /><line x1="12" y1="22" x2="12" y2="15.5" /><polyline points="22 8.5 12 15.5 2 8.5" /><polyline points="2 15.5 12 8.5 22 15.5" /><line x1="12" y1="2" x2="12" y2="8.5" />',
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    category: 'Geometric',
    path: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />',
  },
  {
    id: 'diamond',
    name: 'Facet',
    category: 'Geometric',
    path: '<path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M11 3 8 9l4 13 4-13-3-6" /><path d="M2 9h20" />',
  },
  {
    id: 'orbit',
    name: 'Orbit',
    category: 'Geometric',
    path: '<circle cx="12" cy="12" r="3" /><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-35 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(35 12 12)" />',
  },
  {
    id: 'interlock',
    name: 'Interlock',
    category: 'Geometric',
    path: '<rect x="3" y="3" width="11" height="11" rx="2" /><rect x="10" y="10" width="11" height="11" rx="2" />',
  },
  {
    id: 'spiral',
    name: 'Apex',
    category: 'Geometric',
    path: '<path d="M12 3L3 20h18L12 3z" /><path d="M12 10l-4.5 10" /><path d="M12 10l4.5 10" />',
  },
  {
    id: 'compass',
    name: 'Compass',
    category: 'Geometric',
    path: '<circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />',
  },
  {
    id: 'aperture',
    name: 'Aperture',
    category: 'Geometric',
    path: '<circle cx="12" cy="12" r="10" /><line x1="14.31" y1="8" x2="20.05" y2="17.94" /><line x1="9.69" y1="8" x2="21.17" y2="8" /><line x1="7.38" y1="12" x2="13.12" y2="2.06" /><line x1="9.69" y1="16" x2="3.95" y2="6.06" /><line x1="14.31" y1="16" x2="2.83" y2="16" /><line x1="16.62" y1="12" x2="10.88" y2="21.94" />',
  },

  // Tech
  {
    id: 'terminal',
    name: 'Terminal',
    category: 'Tech',
    path: '<polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />',
  },
  {
    id: 'cpu',
    name: 'Core',
    category: 'Tech',
    path: '<rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v4" /><path d="M15 1v4" /><path d="M9 19v4" /><path d="M15 19v4" /><path d="M1 9h4" /><path d="M1 14h4" /><path d="M19 9h4" /><path d="M19 14h4" />',
  },
  {
    id: 'nodes',
    name: 'Network',
    category: 'Tech',
    path: '<circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="19" r="2.5" /><circle cx="19" cy="19" r="2.5" /><line x1="10.8" y1="7.2" x2="6.2" y2="16.8" /><line x1="13.2" y1="7.2" x2="17.8" y2="16.8" /><line x1="7.5" y1="19" x2="16.5" y2="19" />',
  },
  {
    id: 'bolt',
    name: 'Impulse',
    category: 'Tech',
    path: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />',
  },
  {
    id: 'layers',
    name: 'Stack',
    category: 'Tech',
    path: '<polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />',
  },
  {
    id: 'shield',
    name: 'Vault',
    category: 'Tech',
    path: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" />',
  },
  {
    id: 'pulse',
    name: 'Signal',
    category: 'Tech',
    path: '<path d="M22 12h-4l-3 9L9 3l-3 9H2" />',
  },
  {
    id: 'code',
    name: 'Bracket',
    category: 'Tech',
    path: '<polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="14" y1="4" x2="10" y2="20" />',
  },

  // Nature
  {
    id: 'leaf',
    name: 'Botanica',
    category: 'Nature',
    path: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />',
  },
  {
    id: 'mountain',
    name: 'Ridge',
    category: 'Nature',
    path: '<path d="m8 3 4 8 5-5 5 15H2L8 3z" />',
  },
  {
    id: 'sun',
    name: 'Solstice',
    category: 'Nature',
    path: '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  },
  {
    id: 'waves',
    name: 'Tide',
    category: 'Nature',
    path: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />',
  },
  {
    id: 'droplet',
    name: 'Pure',
    category: 'Nature',
    path: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />',
  },
  {
    id: 'flame',
    name: 'Ember',
    category: 'Nature',
    path: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />',
  },
  {
    id: 'sprout',
    name: 'Bloom',
    category: 'Nature',
    path: '<path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />',
  },

  // Craft
  {
    id: 'penNib',
    name: 'Quill',
    category: 'Craft',
    path: '<path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" />',
  },
  {
    id: 'frame',
    name: 'Atelier',
    category: 'Craft',
    path: '<line x1="22" y1="6" x2="2" y2="6" /><line x1="22" y1="18" x2="2" y2="18" /><line x1="6" y1="2" x2="6" y2="22" /><line x1="18" y1="2" x2="18" y2="22" />',
  },
  {
    id: 'arch',
    name: 'Arch',
    category: 'Craft',
    path: '<path d="M4 21V11a8 8 0 0 1 16 0v10" /><path d="M2 21h20" /><path d="M9 21v-7a3 3 0 0 1 6 0v7" />',
  },
  {
    id: 'hourglass',
    name: 'Chrono',
    category: 'Craft',
    path: '<path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />',
  },
  {
    id: 'anchor',
    name: 'Harbor',
    category: 'Craft',
    path: '<circle cx="12" cy="5" r="3" /><line x1="12" y1="22" x2="12" y2="8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" />',
  },
  {
    id: 'feather',
    name: 'Plume',
    category: 'Craft',
    path: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" /><line x1="16" y1="8" x2="2" y2="22" /><line x1="17.5" y1="15" x2="9" y2="15" />',
  },
  {
    id: 'book',
    name: 'Folio',
    category: 'Craft',
    path: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />',
  },

  // Commerce
  {
    id: 'crown',
    name: 'Sovereign',
    category: 'Commerce',
    path: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />',
  },
  {
    id: 'globe',
    name: 'Global',
    category: 'Commerce',
    path: '<circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',
  },
  {
    id: 'chart',
    name: 'Ascend',
    category: 'Commerce',
    path: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />',
  },
  {
    id: 'key',
    name: 'Keystone',
    category: 'Commerce',
    path: '<circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6" /><path d="m15.5 7.5 3 3L22 7l-3-3" />',
  },
  {
    id: 'briefcase',
    name: 'Venture',
    category: 'Commerce',
    path: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />',
  },
  {
    id: 'coffee',
    name: 'Roastery',
    category: 'Commerce',
    path: '<path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" />',
  },
];
