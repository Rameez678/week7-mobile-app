// Login screen
//   useState     -> form fields, validation errors, show/hide password
//   Context API  -> login() from AuthContext
//   Dimensions   -> card width adapts to phone / tablet / landscape
//   Platform     -> keyboard behaviour, input padding, shadows
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from '../../context/AuthContext';
import { useResponsive } from '../../hooks/use-responsive';
import { colors, shadow } from '../../constants/ui';

type Errors = { email?: string; password?: string; form?: string };

function validate(email: string, password: string): Errors {
  const errors: Errors = {};
  if (!email.trim()) errors.email = 'Email is required.';
  else if (!/^\S+@\S+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Password is required.';
  else if (password.length < 4) errors.password = 'Password must be at least 4 characters.';
  return errors;
}

export default function LoginScreen() {
  const { login } = useAuth();
  const { width, isLandscape, breakpoint, scale } = useResponsive();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  // Wide screens get a two-column layout; phones get a single centred card.
  const wide = breakpoint !== 'phone' || isLandscape;
  const cardWidth = wide ? Math.min(width * 0.45, 440) : width - 32;

  function handleLogin() {
    const found = validate(email, password);
    if (found.email || found.password) {
      setErrors(found);
      return;
    }
    const error = login(email, password);
    setErrors(error ? { form: error } : {});
    // On success, AuthContext updates `user` and the (auth) layout redirects to /home.
  }

  function fillDemo() {
    setEmail('student@Rameez');
    setPassword(DEMO_PASSWORD);
    setErrors({});
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { flexDirection: wide ? 'row' : 'column' }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.hero, wide && { flex: 1, maxWidth: 420, marginRight: 32 }]}>
          <Ionicons name="phone-portrait-outline" size={scale(40)} color={colors.primary} />
          <Text style={[styles.title, { fontSize: scale(28) }]}>Week 7 Mobile App</Text>
          <Text style={styles.subtitle}>
            Adaptive UI, navigation, and state management in React Native.
          </Text>
        </View>

        <View style={[styles.card, shadow, { width: cardWidth }]}>
          <Text style={styles.cardTitle}>Sign in</Text>

          {errors.form ? (
            <View style={styles.formError}>
              <Ionicons name="alert-circle" size={18} color={colors.danger} />
              <Text style={styles.formErrorText}>{errors.form}</Text>
            </View>
          ) : null}

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="you@example.com"
            placeholderTextColor={colors.muted}
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              if (errors.email || errors.form) setErrors({ ...errors, email: undefined, form: undefined });
            }}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="next"
          />
          {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

          <Text style={styles.label}>Password</Text>
          <View style={[styles.input, styles.passwordRow, errors.password && styles.inputError]}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Password"
              placeholderTextColor={colors.muted}
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                if (errors.password || errors.form) setErrors({ ...errors, password: undefined, form: undefined });
              }}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={handleLogin}
            />
            <Pressable
              onPress={() => setShowPassword((v) => !v)}
              hitSlop={10}
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
            >
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
            </Pressable>
          </View>
          {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

          <Pressable
            onPress={handleLogin}
            style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>Log in</Text>
          </Pressable>

          <Pressable onPress={fillDemo} style={styles.demo}>
            <Text style={styles.demoText}>
              Demo account: student@Rameez / {DEMO_PASSWORD}
              {'\n'}
              <Text style={{ color: colors.primary, fontWeight: '600' }}>Tap to fill in</Text>
            </Text>
          </Pressable>

          <Text style={styles.platform}>Running on {Platform.OS}</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    paddingVertical: 48,
  },
  hero: { alignItems: 'flex-start', marginBottom: 24, alignSelf: 'stretch', paddingHorizontal: 8 },
  title: { color: colors.text, fontWeight: '800', marginTop: 12 },
  subtitle: { color: colors.muted, fontSize: 15, marginTop: 8, lineHeight: 22 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  cardTitle: { color: colors.text, fontSize: 22, fontWeight: '700', marginBottom: 16 },
  label: { color: colors.muted, fontSize: 13, fontWeight: '600', marginBottom: 6, marginTop: 8 },
  input: {
    backgroundColor: colors.input,
    color: colors.text,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    paddingHorizontal: 14,
    // Android TextInput has built-in vertical padding, iOS doesn't.
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    fontSize: 16,
  },
  inputError: { borderColor: colors.danger },
  passwordRow: { flexDirection: 'row', alignItems: 'center' },
  passwordInput: { flex: 1, color: colors.text, fontSize: 16, padding: 0 },
  errorText: { color: colors.danger, fontSize: 13, marginTop: 4 },
  formError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(239,68,68,0.12)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  formErrorText: { color: colors.danger, flex: 1 },
  button: {
    backgroundColor: colors.primary,
    borderRadius: Platform.OS === 'ios' ? 14 : 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  demo: { marginTop: 16, padding: 12, borderRadius: 10, backgroundColor: colors.input },
  demoText: { color: colors.muted, fontSize: 13, textAlign: 'center', lineHeight: 20 },
  platform: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 16 },
});
