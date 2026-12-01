// Details screen: reads the params passed from the list (id + title),
// sets the header title from them, and toggles the favourite in Redux.
import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { getLesson, LESSONS, MODULE_COLORS } from '../../../data/lessons';
import { useAppDispatch, useAppSelector } from '../../../store';
import { toggleFavorite } from '../../../store/favoritesSlice';
import { useResponsive } from '../../../hooks/use-responsive';
import { colors, shadow } from '../../../constants/ui';

export default function DetailsScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title?: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { breakpoint } = useResponsive();
  const lesson = getLesson(id);
  const isFav = useAppSelector((s) => (id ? s.favorites.ids.includes(id) : false));

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={styles.body}>That lesson doesn&apos;t exist.</Text>
      </View>
    );
  }

  const index = LESSONS.findIndex((l) => l.id === lesson.id);
  const next = LESSONS[index + 1];
  const accent = MODULE_COLORS[lesson.module];

  return (
    <ScrollView contentContainerStyle={[styles.container, breakpoint !== 'phone' && styles.containerWide]}>
      {/* The header title comes from the route param passed by the previous screen. */}
      <Stack.Screen options={{ title: title ?? lesson.title }} />

      <View style={[styles.card, shadow]}>
        <Text style={[styles.module, { color: accent }]}>
          {lesson.module} · Lesson {index + 1} of {LESSONS.length}
        </Text>
        <Text style={styles.title}>{lesson.title}</Text>
        <View style={styles.meta}>
          <Ionicons name="time-outline" size={16} color={colors.muted} />
          <Text style={styles.metaText}>{lesson.duration}</Text>
        </View>
        <Text style={styles.body}>{lesson.summary}</Text>

        <View style={styles.paramsBox}>
          <Text style={styles.paramsTitle}>Route params received</Text>
          <Text style={styles.code}>{JSON.stringify({ id, title }, null, 2)}</Text>
        </View>

        <Pressable
          onPress={() => dispatch(toggleFavorite(lesson.id))}
          style={[styles.button, isFav ? styles.buttonFav : null]}
          accessibilityRole="button"
        >
          <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={20} color="white" />
          <Text style={styles.buttonText}>{isFav ? 'Saved to favourites' : 'Add to favourites'}</Text>
        </Pressable>

        {next ? (
          <Pressable
            onPress={() => router.replace({ pathname: '/home/details', params: { id: next.id, title: next.title } })}
            style={styles.next}
          >
            <Text style={styles.nextText}>Next: {next.title}</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  container: { padding: 16 },
  containerWide: { maxWidth: 720, width: '100%', alignSelf: 'center', paddingTop: 32 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  module: { fontSize: 13, fontWeight: '700', marginBottom: 8 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginVertical: 10 },
  metaText: { color: colors.muted },
  body: { color: '#cbd5e1', fontSize: 16, lineHeight: 24 },
  paramsBox: { backgroundColor: colors.bg, borderRadius: 12, padding: 12, marginTop: 20 },
  paramsTitle: { color: colors.muted, fontSize: 12, fontWeight: '700', marginBottom: 6 },
  code: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: 13 },
  button: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 20,
  },
  buttonFav: { backgroundColor: '#e11d48' },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  next: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 8,
  },
  nextText: { color: colors.primary, fontWeight: '600', flex: 1 },
});
