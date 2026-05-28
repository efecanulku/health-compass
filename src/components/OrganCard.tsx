import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/theme/useAppTheme';
import type { Organ } from '@/types/organ';

type OrganCardProps = {
  organ: Organ;
  onPress: () => void;
};

export function OrganCard({ organ, onPress }: OrganCardProps) {
  const { colors, colorScheme } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={organ.name}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: `${organ.color}40`,
            shadowOpacity: colorScheme === 'dark' ? 0.35 : 0.1,
          },
        ]}
      >
        <View style={[styles.emojiWrap, { backgroundColor: `${organ.color}22` }]}>
          <Text style={styles.emoji}>{organ.emoji}</Text>
        </View>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {organ.name}
        </Text>
        <Text style={[styles.description, { color: colors.text }]} numberOfLines={3}>
          {organ.shortDescription}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    minHeight: 148,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  emojiWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: {
    fontSize: 22,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
    opacity: 0.75,
  },
});
