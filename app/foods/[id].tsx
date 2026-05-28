import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { InfoBox } from '@/components/InfoBox';
import { SectionTitle } from '@/components/SectionTitle';
import { foods, organs } from '@/data';
import { useAppTheme } from '@/theme/useAppTheme';

const DEFAULT_DISCLAIMER =
  'Bu bilgiler genel bilgilendirme amaçlıdır. Tıbbi tavsiye yerine geçmez.';

export default function FoodDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();

  const foodId = Array.isArray(id) ? id[0] : id;
  const food = foods.find((item) => item.id === foodId);

  const relatedOrgans = useMemo(() => {
    if (!food) return [];
    return food.relatedOrganIds
      .map((organId) => organs.find((organ) => organ.id === organId))
      .filter((organ): organ is NonNullable<typeof organ> => organ !== undefined);
  }, [food]);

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

      {!food ? (
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: colors.text }]}>Besin bulunamadı.</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.emojiWrap, { backgroundColor: `${colors.accent}22` }]}>
            <Text style={styles.emoji}>{food.emoji}</Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{food.name}</Text>
          <Text style={[styles.description, { color: colors.text }]}>{food.shortDescription}</Text>

          <SectionTitle title="Neye katkı sağlayabilir?" />
          <View style={styles.benefitsList}>
            {food.benefits.map((benefit) => (
              <View key={benefit} style={styles.benefitRow}>
                <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                <Text style={[styles.benefitText, { color: colors.text }]}>{benefit}</Text>
              </View>
            ))}
          </View>

          <SectionTitle title="İçerdiği önemli besinler" />
          <View style={styles.chipRow}>
            {food.nutrients.map((nutrient) => (
              <View
                key={nutrient}
                style={[
                  styles.chip,
                  { backgroundColor: colors.card, borderColor: `${colors.primary}44` },
                ]}
              >
                <Text style={[styles.chipText, { color: colors.primary }]}>{nutrient}</Text>
              </View>
            ))}
          </View>

          <SectionTitle title="İlgili kategoriler" />
          <View style={styles.chipRow}>
            {relatedOrgans.map((organ) => (
              <View
                key={organ.id}
                style={[
                  styles.categoryChip,
                  { backgroundColor: colors.card, borderColor: `${organ.color}66` },
                ]}
              >
                <Text style={styles.categoryEmoji}>{organ.emoji}</Text>
                <Text style={[styles.categoryName, { color: colors.text }]}>{organ.name}</Text>
              </View>
            ))}
          </View>

          <InfoBox
            title={food.warning ? 'Dikkat' : 'Bilgilendirme'}
            message={food.warning ?? DEFAULT_DISCLAIMER}
            type={food.warning ? 'warning' : 'info'}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  emojiWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
    alignSelf: 'center',
  },
  emoji: {
    fontSize: 44,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.9,
    marginBottom: 16,
    textAlign: 'center',
  },
  benefitsList: {
    marginBottom: 8,
    gap: 10,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: 10,
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.9,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  categoryEmoji: {
    fontSize: 16,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
  },
});
