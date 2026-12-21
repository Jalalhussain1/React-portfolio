export const THEME_STORAGE_KEY = 'portfolio_gem_theme';

export const GEM_THEMES = [
    {
        id: 'sapphire',
        name: 'Sapphire',
        subtitle: 'Deep blue',
        rgb: '59 130 246',
        hex: '#3b82f6',
        contrast: '#ffffff',
        dot: '#2563eb',
    },
    {
        id: 'emerald',
        name: 'Emerald',
        subtitle: 'Vivid green',
        rgb: '16 185 129',
        hex: '#10b981',
        contrast: '#000000',
        dot: '#10b981',
    },
    {
        id: 'rubellite',
        name: 'Rubellite',
        subtitle: 'Intense pink',
        rgb: '236 72 153',
        hex: '#ec4899',
        contrast: '#ffffff',
        dot: '#ec4899',
    },
    {
        id: 'topaz',
        name: 'Topaz',
        subtitle: 'Imperial orange',
        rgb: '249 115 22',
        hex: '#f97316',
        contrast: '#000000',
        dot: '#f97316',
    },
    {
        id: 'amethyst',
        name: 'Amethyst',
        subtitle: 'Violet',
        rgb: '139 92 246',
        hex: '#8b5cf6',
        contrast: '#ffffff',
        dot: '#8b5cf6',
    },
    {
        id: 'aquamarine',
        name: 'Aquamarine',
        subtitle: 'Light blue',
        rgb: '0 238 255',
        hex: '#00eeff',
        contrast: '#000000',
        dot: '#00eeff',
    },
    {
        id: 'peridot',
        name: 'Peridot',
        subtitle: 'Lime green',
        rgb: '163 230 53',
        hex: '#a3e635',
        contrast: '#000000',
        dot: '#a3e635',
    },
    {
        id: 'tourmaline',
        name: 'Tourmaline',
        subtitle: 'Teal',
        rgb: '20 184 166',
        hex: '#14b8a6',
        contrast: '#000000',
        dot: '#0f766e',
    },
    {
        id: 'onyx',
        name: 'Onyx',
        subtitle: 'Black and ivory',
        rgb: '231 229 228',
        hex: '#e7e5e4',
        contrast: '#000000',
        splitDot: ['#18181b', '#f5f5f4'],
    },
    {
        id: 'diamond',
        name: 'Diamond',
        subtitle: 'White and sparkle',
        rgb: '255 255 255',
        hex: '#ffffff',
        contrast: '#000000',
        splitDot: ['#0f172a', '#ffffff'],
    },
];

export const DEFAULT_THEME_ID = 'aquamarine';

export function getThemeById(themeId) {
    return GEM_THEMES.find((t) => t.id === themeId) || GEM_THEMES.find((t) => t.id === DEFAULT_THEME_ID);
}

export function applyTheme(themeId) {
    const theme = getThemeById(themeId);
    if (typeof document !== 'undefined') {
        const root = document.documentElement;
        root.style.setProperty('--accent', theme.rgb);
        root.style.setProperty('--accent-hex', theme.hex);
        root.style.setProperty('--accent-contrast', theme.contrast);
    }
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
        // Ignore storage errors in private browsing
    }
    return theme;
}

export function loadSavedThemeId() {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved && GEM_THEMES.some((t) => t.id === saved)) {
            return saved;
        }
    } catch {
        // Ignore storage errors
    }
    return DEFAULT_THEME_ID;
}

