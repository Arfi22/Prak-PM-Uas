// src/screens/DetailProductScreen.js

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { formatRupiah } from '../utils/currency';
import { colors } from '../theme/colors';

export default function DetailProductScreen({ route }) {
  const { product } = route.params;
  const { toggleWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  return (
    <View style={styles.flex}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

        <View style={styles.priceBlock}>
          <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          <View style={styles.ratingPill}>
            <Text style={styles.ratingText}>★ {product.rating ?? '-'}</Text>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.category}>Kategori: {product.category}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Stok</Text>
              <Text style={styles.metaValue}>{product.stock ?? '-'}</Text>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Merek</Text>
              <Text style={styles.metaValue}>{product.brand ?? '-'}</Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <CustomButton
          title={inWishlist ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          variant={inWishlist ? 'outline' : 'primary'}
          onPress={() => toggleWishlist(product)}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bgCard },
  scrollContent: { paddingBottom: 16 },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: '#F3F4F6',
  },
  priceBlock: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  ratingPill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textDark,
  },
  category: {
    fontSize: 12,
    color: colors.textMuted,
    textTransform: 'capitalize',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgPage,
    borderRadius: 10,
    marginTop: 16,
    paddingVertical: 12,
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
  },
  metaLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textDark,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textDark,
    marginTop: 22,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: colors.textBody,
    lineHeight: 21,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: colors.bgCard,
  },
});
