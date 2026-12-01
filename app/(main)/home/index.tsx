// Lessons list
//   Dimensions -> number of grid columns follows the screen width
//   Navigation -> tapping a card pushes Details and passes params
//   useState   -> module filter
import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../context/AuthContext';
import { useResponsive } from '../../../hooks/use-responsive';
import { useAppSelector } from '../../../store';
import { LESSONS, type Lesson } from '../../../data/lessons';
import { LessonCard } from '../../../components/lesson-card';
import { colors } from '../../../constants/ui';

const FILTERS = ['All', 'Adaptive UI', 'Navigation', 'State Management'] as const;
type Filter = (typeof FILTERS)[number];

const GAP = 12;

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { width, columns, breakpoint } = useResponsive();
  const favCount = useAppSelector((s) => s.favorites.ids.length);
  const [filter, setFilter] = useState<Filter>('All');

  const data = filter === 'All' ? LESSONS : LESSONS.filter((l) => l.module === filter);

  function openLesson(lesson: Lesson) {
    // Passing data to the next screen via route params.
    router.push({ pathname: '/home/details', params: { id: lesson.id, title: lesson.title } });
  }

  return (
    <FlatList
      // Changing numColumns on the fly needs a new key so FlatList re-mounts.
      key={`cols-${columns}`}
      data={data}
      numColumns={columns}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      columnWrapperStyle={columns > 1 ? { gap: GAP } : undefined}
      ItemSeparatorComponent={() => <View style={{ height: GAP }} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi {user?.name} 👋</Text>
          <Text style={styles.sub}>
            {LESSONS.length} lessons · {favCount} favourite{favCount === 1 ? '' : 's'}
          </Text>
          <Text style={styles.dims}>
            {Math.round(width)}px wide · {breakpoint} layout · {columns} column{columns > 1 ? 's' : ''}
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
            {FILTERS.map((f) => (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.chip, filter === f && styles.chipActive]}
              >
                <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      }
      renderItem={({ item }) => (
        <View style={{ flex: 1 / columns }}>
          <LessonCard lesson={item} onPress={() => openLesson(item)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 32, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  header: { marginBottom: 16 },
  greeting: { color: colors.text, fontSize: 26, fontWeight: '800' },
  sub: { color: colors.muted, marginTop: 4, fontSize: 15 },
  dims: { color: colors.primary, marginTop: 4, fontSize: 12 },
  filters: { gap: 8, marginTop: 16 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    backgroundColor: colors.card,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.muted, fontWeight: '600', fontSize: 13 },
  chipTextActive: { color: 'white' },
});
