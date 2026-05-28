import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FoodCard } from '@/components/FoodCard';
import { foods, organs } from '@/data';
import { useAppTheme } from '@/theme/useAppTheme';
import type { Food } from '@/types/food';

export default function OrganDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();

  const organId = Array.isArray(id) ? id[0] : id;
  const organ = organs.find((item) => item.id === organId);

  const relatedFoods = useMemo(
    () =>
      organId
        ? foods.filter((food) => food.relatedOrganIds.includes(organId))
        : [],
    [organId],
  );

  const handleFoodPress = (food: Food) => {
    router.push({
      pathname: '/foods/[id]',
      params: { id: food.id },
    });
  };

  if (!organ) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Geri dön"
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.backText, { color: colors.primary }]}>← Geri</Text>
          </Pressable>
        </View>
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: colors.text }]}>Kategori bulunamadı.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={relatedFoods}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Geri dön"
                onPress={() => router.back()}
                style={[styles.backButton, { backgroundColor: colors.card }]}
              >
                <Text style={[styles.backText, { color: colors.primary }]}>← Geri</Text>
              </Pressable>
            </View>

            <View style={[styles.emojiWrap, { backgroundColor: `${organ.color}22` }]}>
              <Text style={styles.emoji}>{organ.emoji}</Text>
            </View>
            <Text style={[styles.title, { color: colors.text }]}>{organ.name}</Text>
            <Text style={[styles.description, { color: colors.text }]}>{organ.description}</Text>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Önerilen besinler</Text>

            {relatedFoods.length === 0 ? (
              <View
                style={[
                  styles.emptyState,
                  { backgroundColor: colors.card, borderColor: `${colors.primary}33` },
                ]}
              >
                <Text style={[styles.emptyStateText, { color: colors.text }]}>
                  Bu kategori için henüz besin eklenmedi.
                </Text>
              </View>
            ) : null}
          </>
        }
        renderItem={({ item }) => (
          <FoodCard food={item} onPress={() => handleFoodPress(item)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  emojiWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.9,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  emptyState: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    opacity: 0.8,
  },
});
