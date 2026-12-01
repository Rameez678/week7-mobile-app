// Favourites: reads global state from Redux, so it stays in sync with
// hearts tapped on the Lessons and Details screens.
import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../../store';
import { clearFavorites, removeFavorite } from '../../store/favoritesSlice';
import { LESSONS, MODULE_COLORS } from '../../data/lessons';
import { colors } from '../../constants/ui';

export default function FavoritesScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const ids = useAppSelector((s) => s.favorites.ids);
  const favorites = LESSONS.filter((l) => ids.includes(l.id));

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <Ionicons name="heart-outline" size={48} color={colors.muted} />
        <Text style={styles.emptyTitle}>No favourites yet</Text>
        <Text style={styles.emptyText}>Tap the heart on any lesson to save it here.</Text>
        <Pressable style={styles.button} onPress={() => router.navigate('/home')}>
          <Text style={styles.buttonText}>Browse lessons</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(l) => l.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.count}>{favorites.length} saved</Text>
          <Pressable onPress={() => dispatch(clearFavorites())}>
            <Text style={styles.clear}>Clear all</Text>
          </Pressable>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          onPress={() => router.push({ pathname: '/home/details', params: { id: item.id, title: item.title } })}
        >
          <View style={[styles.dot, { backgroundColor: MODULE_COLORS[item.module] }]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.module}>{item.module}</Text>
          </View>
          <Pressable onPress={() => dispatch(removeFavorite(item.id))} hitSlop={10} accessibilityLabel="Remove">
            <Ionicons name="close-circle" size={22} color={colors.muted} />
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, maxWidth: 720, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  count: { color: colors.muted, fontWeight: '600' },
  clear: { color: colors.danger, fontWeight: '600' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  title: { color: colors.text, fontWeight: '700', fontSize: 15 },
  module: { color: colors.muted, fontSize: 12, marginTop: 2 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyTitle: { color: colors.text, fontSize: 20, fontWeight: '700', marginTop: 12 },
  emptyText: { color: colors.muted, marginTop: 6, textAlign: 'center' },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 20,
  },
  buttonText: { color: 'white', fontWeight: '700' },
});
