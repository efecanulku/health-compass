export const THEME_STORAGE_KEY = '@health-compass/theme-preference';

export const colors = {
  light: {
    primary: '#2E7D5B',
    background: '#FAF8F1',
    card: '#FFFFFF',
    text: '#263238',
    accent: '#81C784',
  },
  dark: {
    primary: '#4CAF7A',
    background: '#0F1411',
    card: '#171F1A',
    text: '#F1F5F2',
    accent: '#81C784',
  },
} as const;

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedColorScheme = keyof typeof colors;
export type ThemeColors = (typeof colors)[ResolvedColorScheme];

export const themePreferences: ThemePreference[] = ['system', 'light', 'dark'];

export function isThemePreference(value: string | null): value is ThemePreference {
  return themePreferences.includes(value as ThemePreference);
}
