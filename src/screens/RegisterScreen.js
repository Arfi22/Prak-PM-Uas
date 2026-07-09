// src/screens/RegisterScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import InputField from '../components/InputField';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!fullName.trim()) next.fullName = 'Nama lengkap wajib diisi';

    if (!username.trim()) {
      next.username = 'Username wajib diisi';
    } else if (username.trim().includes(' ')) {
      next.username = 'Username tidak boleh mengandung spasi';
    }

    if (!email.trim()) {
      next.email = 'Email wajib diisi';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Format email tidak valid';
    }

    if (!password) {
      next.password = 'Password wajib diisi';
    } else if (password.length < 6) {
      next.password = 'Password minimal 6 karakter';
    }

    if (confirmPassword !== password) {
      next.confirmPassword = 'Konfirmasi password tidak cocok';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleRegister = async () => {
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        fullName: fullName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      });
      Alert.alert(
        'Pendaftaran berhasil',
        'Akun kamu berhasil dibuat. Silakan login menggunakan username dan password yang baru saja kamu daftarkan.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    } catch (err) {
      setServerError(err.message || 'Pendaftaran gagal, coba lagi');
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
          <Text style={styles.title}>Daftar Akun</Text>
          <Text style={styles.subtitle}>Buat akun untuk mulai jual-beli di KampusMarket</Text>
        </View>

        <View style={styles.card}>
          <InputField
            label="Nama Lengkap"
            placeholder="Nama kamu"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
            autoCapitalize="words"
          />
          <InputField
            label="Username"
            placeholder="contoh: arfiaksa"
            value={username}
            onChangeText={setUsername}
            error={errors.username}
          />
          <InputField
            label="Email"
            placeholder="nama@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            error={errors.email}
          />
          <InputField
            label="Password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />
          <InputField
            label="Konfirmasi Password"
            placeholder="Ulangi password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            error={errors.confirmPassword}
          />

          {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}

          <CustomButton title="Daftar" onPress={handleRegister} loading={loading} />

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>
              Masuk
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
    paddingTop: 56,
    paddingBottom: 36,
  },
  title: {
    fontSize: 24,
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
    paddingTop: 24,
    paddingBottom: 40,
  },
  serverError: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  loginText: { color: colors.textMuted, fontSize: 14 },
  loginLink: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});
