// src/api/productApi.js
// Semua request ke API publik DummyJSON dikumpulkan di sini
// supaya screen tidak perlu tahu detail endpoint / format response.

const BASE_URL = 'https://dummyjson.com';

/**
 * Ambil daftar produk. Kalau ada searchQuery, pakai endpoint /search
 * supaya pencarian dilakukan di server (lebih ringan dari filter manual).
 */
export async function fetchProducts(searchQuery = '') {
  const url = searchQuery.trim()
    ? `${BASE_URL}/products/search?q=${encodeURIComponent(searchQuery.trim())}`
    : `${BASE_URL}/products?limit=100`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Gagal mengambil data produk dari server');
  }
  const data = await res.json();
  return data.products ?? [];
}

/**
 * Ambil daftar kategori produk untuk filter.
 * DummyJSON kadang mengembalikan array of string, kadang array of object
 * {slug, name, url} tergantung versi API -> ditangani dua-duanya.
 */
export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) {
    throw new Error('Gagal mengambil kategori produk');
  }
  const data = await res.json();
  return data.map((item) => (typeof item === 'string' ? item : item.slug));
}

/**
 * Simulasi login memakai endpoint auth resmi DummyJSON.
 * Akun untuk testing (lihat https://dummyjson.com/users):
 *   username: emilys   password: emilyspass
 */
export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  if (!res.ok) {
    throw new Error('Username atau password salah');
  }
  return res.json();
}

/**
 * Simulasi daftar akun baru lewat endpoint /users/add.
 * Catatan: DummyJSON tidak benar-benar menyimpan user baru secara permanen,
 * ini murni untuk mensimulasikan alur pendaftaran sesuai ketentuan tugas.
 */
export async function registerUser({ fullName, email, password }) {
  const res = await fetch(`${BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: fullName,
      email,
      password,
    }),
  });

  if (!res.ok) {
    throw new Error('Gagal mendaftarkan akun, coba lagi');
  }
  return res.json();
}
