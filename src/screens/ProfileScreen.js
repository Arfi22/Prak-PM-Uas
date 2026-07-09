// src/screens/ProfileScreen.js

import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.banner}>
        <Image
          source={{ uri: user?.image || 'https://dummyjson.com/icon/user/128' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.username}>@{user?.username}</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <InfoRow label="Nama Lengkap" value={`${user?.firstName ?? ''} ${user?.lastName ?? ''}`} />
          <InfoRow label="Email" value={user?.email ?? '-'} />
          <InfoRow label="Username" value={user?.username ?? '-'} />
          <InfoRow label="Gender" value={user?.gender ?? '-'} />
        </View>

        <View style={styles.buttonWrap}>
          <CustomButton title="Keluar" variant="outline" onPress={logout} />
        </View>
      </View>
    </SafeAreaView>
  );
}


function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPage },
  banner: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 28,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  container: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E5E7EB',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 12,
  },
  email: {
    fontSize: 13,
    color: colors.primaryLight,
    marginTop: 2,
  },
  username: {
    fontSize: 12,
    color: colors.primaryLight,
    marginTop: 2,
  },
  card: {
    width: '100%',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: 16,
    marginTop: -8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.bgPage,
  },
  infoLabel: {
    fontSize: 13,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: 13,
    color: colors.textDark,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  buttonWrap: {
    width: '100%',
    marginTop: 28,
  },
});
