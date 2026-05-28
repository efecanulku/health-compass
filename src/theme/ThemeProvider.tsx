import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';

import {
  THEME_STORAGE_KEY,
  colors,
  isThemePreference,
  type ResolvedColorScheme,
  type ThemeColors,
  type ThemePreference,
} from './colors';

export type ThemeContextValue = {
  preference: ThemePreference;
  colorScheme: ResolvedColorScheme;
  colors: ThemeColors;
  setPreference: (preference: ThemePreference) => Promise<void>;
  isReady: boolean;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference>('system');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPreference() {
      try {
        const stored = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        if (isMounted && isThemePreference(stored)) {
          setPreferenceState(stored);
        }
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    }

    loadPreference();

    return () => {
      isMounted = false;
    };
  }, []);

  const setPreference = useCallback(async (next: ThemePreference) => {
    setPreferenceState(next);
    await AsyncStorage.setItem(THEME_STORAGE_KEY, next);
  }, []);

  const colorScheme: ResolvedColorScheme = useMemo(() => {
    if (preference === 'system') {
      return systemColorScheme === 'dark' ? 'dark' : 'light';
    }
    return preference;
  }, [preference, systemColorScheme]);

  const themeColors = colors[colorScheme];

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      colorScheme,
      colors: themeColors,
      setPreference,
      isReady,
    }),
    [preference, colorScheme, themeColors, setPreference, isReady],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
