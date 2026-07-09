// src/screens/CartScreen.js
// Halaman Keranjang/Wishlist: menampilkan produk yang disimpan user.

import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';

export default function CartScreen({ navigation }) {
  const { items, removeFromWishlist } = useCart();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist Saya</Text>
        <Text style={styles.subtitle}>{items.length} produk tersimpan</Text>
      </View>

      {items.length === 0 ? (
        <StatusView status="empty" message="Belum ada produk di wishlist kamu" />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('DetailProduct', { product: item })}
              rightAction={
                <Pressable onPress={() => removeFromWishlist(item.id)} hitSlop={10}>
                  <Text style={styles.removeText}>✕</Text>
                </Pressable>
              }
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPage },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textDark,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  row: {
    gap: 10,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
  removeText: {
    color: colors.danger,
    fontSize: 13,
    fontWeight: '800',
  },
});
