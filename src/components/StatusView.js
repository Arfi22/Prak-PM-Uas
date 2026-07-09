// src/components/StatusView.js
// Menampilkan status pengambilan data (loading / error / kosong) secara konsisten
// di seluruh aplikasi, supaya aplikasi tidak "diam" atau crash saat gagal.

import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';
import { colors } from '../theme/colors';

export default function StatusView({ status, message, onRetry }) {
  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.text}>Sedang memuat data...</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.text}>{message || 'Gagal memuat data'}</Text>
        {onRetry ? (
          <View style={styles.retryButton}>
            <CustomButton title="Coba Lagi" onPress={onRetry} variant="outline" />
          </View>
        ) : null}
      </View>
    );
  }

  if (status === 'empty') {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>🔍</Text>
        <Text style={styles.text}>{message || 'Tidak ada data ditemukan'}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  text: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  retryButton: {
    marginTop: 16,
    minWidth: 140,
  },
});
