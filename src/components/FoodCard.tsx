import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/theme/useAppTheme';
import type { Food } from '@/types/food';

type FoodCardProps = {
  food: Food;
  onPress: () => void;
  showFavoriteButton?: boolean;
};

export function FoodCard({ food, onPress }: FoodCardProps) {
  const { colors, colorScheme } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={food.name}
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: `${colors.primary}33`,
            shadowOpacity: colorScheme === 'dark' ? 0.35 : 0.1,
          },
        ]}
      >
        <View style={[styles.emojiWrap, { backgroundColor: `${colors.accent}22` }]}>
          <Text style={styles.emoji}>{food.emoji}</Text>
        </View>

        <View style={styles.content}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {food.name}
          </Text>
          <Text style={[styles.description, { color: colors.text }]} numberOfLines={2}>
            {food.shortDescription}
          </Text>
        </View>

        <View style={styles.trailing}>
          <Text style={[styles.detailText, { color: colors.primary }]}>Detay</Text>
          <Text style={[styles.chevron, { color: colors.primary }]}>›</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  emojiWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  emoji: {
    fontSize: 24,
  },
  content: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
    opacity: 0.75,
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  detailText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chevron: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: -2,
  },
});
