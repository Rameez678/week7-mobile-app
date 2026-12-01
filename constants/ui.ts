// Shared colours and a cross-platform shadow built with the Platform API.
import { Platform } from 'react-native';

export const colors = {
  bg: '#020617',
  card: '#0f172a',
  cardBorder: '#1e293b',
  text: '#f8fafc',
  muted: '#94a3b8',
  primary: '#6366f1',
  danger: '#ef4444',
  input: '#1e293b',
};

// iOS uses shadow* props, Android uses elevation, web uses boxShadow.
export const shadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  android: { elevation: 6 },
  default: { boxShadow: '0 6px 20px rgba(0,0,0,0.35)' },
});

export const fontFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
});
