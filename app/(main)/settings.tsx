// Profile & Device: Context (user), Redux (favourite count),
// Dimensions (live screen size) and Platform (OS info) in one place.
import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useAppSelector } from '../../store';
import { useResponsive } from '../../hooks/use-responsive';
import { colors } from '../../constants/ui';

function Row({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const favCount = useAppSelector((s) => s.favorites.ids.length);
  const { width, height, breakpoint, isLandscape } = useResponsive();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.section}>Account · Context API</Text>
      <View style={styles.card}>
        <Row label="Name" value={user?.name ?? '-'} />
        <Row label="Email" value={user?.email ?? '-'} />
      </View>

      <Text style={styles.section}>Global state · Redux</Text>
      <View style={styles.card}>
        <Row label="Favourite lessons" value={favCount} />
      </View>

      <Text style={styles.section}>Screen · Dimensions API</Text>
      <View style={styles.card}>
        <Row label="Width" value={`${Math.round(width)} px`} />
        <Row label="Height" value={`${Math.round(height)} px`} />
        <Row label="Orientation" value={isLandscape ? 'Landscape' : 'Portrait'} />
        <Row label="Layout" value={breakpoint} />
      </View>

      <Text style={styles.section}>Device · Platform API</Text>
      <View style={styles.card}>
        <Row label="OS" value={Platform.OS} />
        <Row label="Version" value={String(Platform.Version ?? 'n/a')} />
        <Row
          label="Note"
          value={Platform.select({
            ios: 'iOS shadows use shadow* props',
            android: 'Android shadows use elevation',
            default: 'Web shadows use boxShadow',
          })}
        />
      </View>

      <Pressable style={styles.logout} onPress={logout} accessibilityRole="button">
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, maxWidth: 720, width: '100%', alignSelf: 'center' },
  section: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.cardBorder,
    gap: 16,
  },
  label: { color: colors.muted },
  value: { color: colors.text, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  logout: {
    marginTop: 28,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 16 },
});
