export const VALID_THEMES = ['galaxy', 'cosmic-pop', 'supernova'];
export const DEFAULT_THEME = 'cosmic-pop';
export const THEME_STORAGE_KEY = 'attendtrack_design_theme';

export const THEME_OPTIONS = [
  {
    id: 'galaxy',
    emoji: '🌌',
    label: 'Galaxy',
    shortLabel: 'Galaxy',
    subtitle: 'Galaxy Attendance Suite • Fast & Easy',
    description: 'Deep space nebula, starfield & cosmic glow',
    title: 'Switch to Galaxy Edition',
    activeClass:
      'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.45)] font-bold',
    hoverClass: 'hover:text-white',
  },
  {
    id: 'cosmic-pop',
    emoji: '💥',
    label: 'Cosmic Pop',
    shortLabel: 'Cosmic Pop',
    subtitle: 'Cosmic Pop Edition • Neo-Galaxy Brutal',
    description: 'Neo-Brutal cyan borders & purple hard shadows',
    title: 'Switch to Cosmic Pop (Neo-Galaxy Brutal)',
    activeClass:
      'bg-cyan-400 text-[#090b1a] shadow-[2px_2px_0px_#a855f7] font-black',
    hoverClass: 'hover:text-cyan-300',
  },
  {
    id: 'supernova',
    emoji: '🌸',
    label: 'Supernova',
    shortLabel: 'Supernova',
    subtitle: 'Supernova Pastel • Pink Nebula Brutal',
    description: 'Pink nebula pastel with plum ink & cyber cyan',
    title: 'Switch to Supernova Pastel (Pink Nebula Brutal)',
    activeClass:
      'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-[2px_2px_0px_#3b0764] font-black',
    hoverClass: 'hover:text-pink-300',
  },
];

export function isValidTheme(theme) {
  return VALID_THEMES.includes(theme);
}

export function getInitialDesignTheme() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('theme');
    if (isValidTheme(urlTheme)) {
      localStorage.setItem(THEME_STORAGE_KEY, urlTheme);
      return urlTheme;
    }
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch (e) {}
  return DEFAULT_THEME;
}

export function getNextTheme(currentTheme) {
  const idx = VALID_THEMES.indexOf(currentTheme);
  if (idx === -1) return DEFAULT_THEME;
  return VALID_THEMES[(idx + 1) % VALID_THEMES.length];
}

export const FONT_SCALE_STORAGE_KEY = 'astroroll_font_scale';

export const FONT_SCALE_OPTIONS = [
  { id: 'sm', label: 'A-', size: '90%', title: 'Decrease text size', ariaLabel: 'Decrease text size' },
  { id: 'md', label: 'A', size: '100%', title: 'Default text size', ariaLabel: 'Reset to default text size' },
  { id: 'lg', label: 'A+', size: '112.5%', title: 'Increase text size', ariaLabel: 'Increase text size' }
];

export function getInitialFontScale() {
  try {
    const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY);
    if (FONT_SCALE_OPTIONS.some((opt) => opt.id === saved)) return saved;
  } catch (e) {}
  return 'md';
}
