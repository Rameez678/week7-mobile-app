// Drawer navigator. The "home" entry is itself a Stack (nested navigators).
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItemList,
  type DrawerContentComponentProps,
} from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useAppSelector } from '../../store';
import { colors } from '../../constants/ui';

function DrawerContent(props: DrawerContentComponentProps) {
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1, backgroundColor: colors.card }}>
      <DrawerContentScrollView {...props}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.name.charAt(0)}</Text>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <Pressable style={styles.logout} onPress={logout} accessibilityRole="button">
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

export default function MainLayout() {
  const { user } = useAuth();
  const favCount = useAppSelector((s) => s.favorites.ids.length);

  // Protect every screen in this group.
  if (!user) return <Redirect href="/login" />;

  return (
    <Drawer
      initialRouteName="home"
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        drawerActiveTintColor: colors.text,
        drawerActiveBackgroundColor: colors.primary,
        drawerInactiveTintColor: colors.muted,
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Drawer.Screen
        name="home"
        options={{
          title: 'Lessons',
          drawerIcon: ({ color, size }) => <Ionicons name="book-outline" color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="favorites"
        options={{
          title: favCount ? `Favourites (${favCount})` : 'Favourites',
          drawerIcon: ({ color, size }) => <Ionicons name="heart-outline" color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Profile & Device',
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" color={color} size={size} />,
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  profile: { padding: 16, marginBottom: 8, borderBottomWidth: 1, borderBottomColor: colors.cardBorder },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: { color: 'white', fontSize: 24, fontWeight: '700' },
  name: { color: colors.text, fontSize: 18, fontWeight: '700' },
  email: { color: colors.muted, marginTop: 2 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  logoutText: { color: colors.danger, fontWeight: '600', fontSize: 16 },
});
