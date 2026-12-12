/**
 * Inline SVG icons: only the ones the app uses. Each icon is one path `d`
 * on a 24 x 24 grid, drawn with a 2px round stroke and no fill.
 * Shapes adapted from Lucide (https://lucide.dev, ISC License); circles,
 * rects, lines and polylines are converted to subpaths.
 */
export const ICONS = {
  'alert-circle':
    'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zM12 8v4M12 16h.01',
  'arrow-right':
    'M5 12h14M12 5l7 7-7 7',
  'chevron-left':
    'M15 18l-6-6 6-6',
  'chevron-right':
    'M9 18l6-6-6-6',
  download:
    'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10L12 15 17 10M12 15L12 3',
  github:
    'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2',
  globe:
    'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20',
  'graduation-cap':
    'M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5',
  linkedin:
    'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12h-4zM2 4a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  'map-pin':
    'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  menu:
    'M4 6h16M4 12h16M4 18h16',
  'message-square':
    'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  moon:
    'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
  send:
    'M22 2l-7 20-4-9-9-4ZM22 2 11 13',
  sun:
    'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
  twitter:
    'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z',
  x:
    'M18 6 6 18M6 6l12 12',
} as const satisfies Record<string, string>;

export type IconName = keyof typeof ICONS;
