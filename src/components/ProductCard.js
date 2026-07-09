// src/components/ProductCard.js
// Kartu produk reusable ala grid marketplace (gambar di atas, info di bawah),
// dipakai di HomeScreen (katalog) dan CartScreen (wishlist).

import React from 'react';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { formatRupiah } from '../utils/currency';
import { colors } from '../theme/colors';

export default function ProductCard({ product, onPress, rightAction }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />
        {rightAction ? <View style={styles.rightAction}>{rightAction}</View> : null}
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>{formatRupiah(product.price)}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.rating}>★ {product.rating ?? '-'}</Text>
          <Text style={styles.category} numberOfLines={1}>{product.category}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  rightAction: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  info: {
    padding: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textDark,
    minHeight: 32,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primaryDark,
    marginTop: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  rating: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: '600',
    marginRight: 6,
  },
  category: {
    fontSize: 11,
    color: colors.textFaint,
    textTransform: 'capitalize',
    flexShrink: 1,
  },
});
