import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OrganCard } from '@/components/OrganCard';
import { ThemeSelector } from '@/components/ThemeSelector';
import { organs } from '@/data';
import { useAppTheme } from '@/theme/useAppTheme';
import type { Organ } from '@/types/organ';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();

  const handleOrganPress = (organ: Organ) => {
    router.push({
      pathname: '/organs/[id]',
      params: { id: organ.id },
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={organs}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>
              Bugün hangi alanı desteklemek istiyorsun?
            </Text>
            <Text style={[styles.subtitle, { color: colors.primary }]}>
              Vücut bölgesi seç, destekleyici besinleri keşfet.
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <ThemeSelector />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <OrganCard organ={item} onPress={() => handleOrganPress(item)} />
          </View>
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
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 20,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 34,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 22,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  cardWrapper: {
    flex: 1,
  },
  footer: {
    marginTop: 8,
    alignItems: 'center',
  },
});
