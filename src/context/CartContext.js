// src/context/CartContext.js
// Menyimpan daftar produk yang di-wishlist/keranjang-kan user.
// Dipisah dari AuthContext supaya setiap context punya tanggung jawab jelas.

import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const isInWishlist = useCallback(
    (id) => items.some((p) => p.id === id),
    [items]
  );

  const addToWishlist = useCallback((product) => {
    setItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product]
    );
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    },
    [isInWishlist, addToWishlist, removeFromWishlist]
  );

  const value = useMemo(
    () => ({ items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }),
    [items, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart harus dipakai di dalam <CartProvider>');
  return ctx;
}
