// src/screens/LoginScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!username.trim()) next.username = 'Username wajib diisi';
    if (!password) {
      next.password = 'Password wajib diisi';
    } else if (password.length < 4) {
      next.password = 'Password minimal 4 karakter';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleLogin = async () => {
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(username.trim(), password);
      // Setelah isLoggedIn true, RootNavigator otomatis pindah ke MainTabs
    } catch (err) {
      setServerError(err.message || 'Login gagal, periksa kembali data Anda');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.banner}>
          <Text style={styles.brand}>KampusMarket</Text>
          <Text style={styles.subtitle}>Marketplace jual-beli barang bekas mahasiswa</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Masuk ke akun kamu</Text>

          <InputField
            label="Username"
            placeholder="contoh: emilys"
            value={username}
            onChangeText={setUsername}
            error={errors.username}
          />
          <InputField
            label="Password"
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />

          {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

          <CustomButton title="Masuk" onPress={handleLogin} loading={loading} />

          <Text style={styles.hint}>
            Gunakan akun demo DummyJSON: username "emilys", password "emilyspass"
          </Text>

          <View style={styles.registerRow}>
            <Text style={styles.registerText}>Belum punya akun? </Text>
            <Text style={styles.registerLink} onPress={() => navigation.navigate('Register')}>
              Daftar di sini
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.primary },
  scroll: { flexGrow: 1 },
  banner: {
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 48,
  },
  brand: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: colors.primaryLight,
    textAlign: 'center',
    marginTop: 6,
  },
  card: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 40,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 18,
  },
  serverError: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    color: colors.textFaint,
    textAlign: 'center',
    marginTop: 14,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  registerText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  registerLink: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
