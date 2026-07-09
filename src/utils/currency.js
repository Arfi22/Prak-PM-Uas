// src/utils/currency.js
// Util untuk mengubah harga produk (USD, dari API DummyJSON) menjadi format
// mata uang Rupiah (IDR) yang rapi, contoh: Rp154.700

// Kurs simulasi USD -> IDR. Ubah nilai ini jika ingin menyesuaikan kurs.
export const USD_TO_IDR_RATE = 15800;

/**
 * Mengubah harga USD dari API menjadi angka Rupiah (tanpa simbol).
 * @param {number} usdPrice - harga dalam USD dari DummyJSON
 * @param {number} rate - kurs konversi, default USD_TO_IDR_RATE
 */
export function toRupiahAmount(usdPrice, rate = USD_TO_IDR_RATE) {
  const price = Number(usdPrice) || 0;
  return Math.round(price * rate);
}

/**
 * Mengubah harga USD dari API menjadi string Rupiah yang sudah diformat,
 * contoh: 9.99 -> "Rp157.842"
 * @param {number} usdPrice - harga dalam USD dari DummyJSON
 * @param {number} rate - kurs konversi, default USD_TO_IDR_RATE
 */
export function formatRupiah(usdPrice, rate = USD_TO_IDR_RATE) {
  const amount = toRupiahAmount(usdPrice, rate);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
