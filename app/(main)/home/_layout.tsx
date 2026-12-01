// Stack navigator nested inside the drawer's "Lessons" item.
// The list hides its header (the drawer already shows one); Details shows a back button.
import React from 'react';
import { Stack } from 'expo-router';
import { colors } from '../../../constants/ui';

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="details" options={{ title: 'Lesson' }} />
    </Stack>
  );
}
