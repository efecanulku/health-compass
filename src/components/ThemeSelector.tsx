import { Pressable, StyleSheet, Text, View } from 'react-native';

import { themePreferences, type ThemePreference } from '@/theme/colors';
import { useAppTheme } from '@/theme/useAppTheme';

const labels: Record<ThemePreference, string> = {
  system: 'Sistem',
  light: 'Açık',
  dark: 'Koyu',
};

export function ThemeSelector() {
  const { colors, preference, setPreference } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: colors.text }]}>Tema</Text>
      <View
        style={[
          styles.row,
          { backgroundColor: colors.card, borderColor: `${colors.primary}33` },
        ]}
      >
        {themePreferences.map((option) => {
          const isActive = preference === option;

          return (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              onPress={() => setPreference(option)}
              style={[
                styles.option,
                isActive && {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: isActive ? colors.card : colors.text },
                ]}
              >
                {labels[option]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 320,
    marginTop: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
