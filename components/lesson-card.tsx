import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { type Lesson, MODULE_COLORS } from '../data/lessons';
import { useAppDispatch, useAppSelector } from '../store';
import { toggleFavorite } from '../store/favoritesSlice';
import { colors, shadow } from '../constants/ui';

type Props = { lesson: Lesson; onPress: () => void };

export function LessonCard({ lesson, onPress }: Props) {
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((s) => s.favorites.ids.includes(lesson.id));
  const accent = MODULE_COLORS[lesson.module];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, shadow, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
    >
      <View style={styles.top}>
        <Text style={[styles.module, { color: accent, borderColor: accent }]}>{lesson.module}</Text>
        <Pressable
          onPress={() => dispatch(toggleFavorite(lesson.id))}
          hitSlop={10}
          accessibilityLabel={isFav ? 'Remove from favourites' : 'Add to favourites'}
        >
          <Ionicons name={isFav ? 'heart' : 'heart-outline'} size={22} color={isFav ? '#f43f5e' : colors.muted} />
        </Pressable>
      </View>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.summary} numberOfLines={2}>
        {lesson.summary}
      </Text>
      <View style={styles.meta}>
        <Ionicons name="time-outline" size={14} color={colors.muted} />
        <Text style={styles.metaText}>{lesson.duration}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  module: {
    fontSize: 11,
    fontWeight: '700',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    overflow: 'hidden',
  },
  title: { color: colors.text, fontSize: 17, fontWeight: '700', marginBottom: 6 },
  summary: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 12 },
  metaText: { color: colors.muted, fontSize: 12 },
});
