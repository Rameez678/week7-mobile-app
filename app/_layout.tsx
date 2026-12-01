// Root layout: wraps every screen in the global providers.
//   Redux Provider -> global store (favourites)
//   AuthProvider   -> Context API (logged-in user)
import React from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider as ReduxProvider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store } from '../store';
import { AuthProvider } from '../context/AuthContext';

export default function RootLayout() {
  return (
    <ReduxProvider store={store}>
      <AuthProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar style="light" />
          <Slot />
        </GestureHandlerRootView>
      </AuthProvider>
    </ReduxProvider>
  );
}
