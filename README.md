# KampusMarket

UAS Praktikum Pemrograman Mobile — Aplikasi marketplace jual-beli barang bekas mahasiswa, dibangun dengan React Native + Expo, memakai API publik [DummyJSON](https://dummyjson.com) untuk data produk dan simulasi login.

## Cara Menjalankan

1. Pastikan sudah terinstall Node.js (LTS) dan aplikasi **Expo Go** di HP (Android/iOS), atau emulator.
2. Buka folder project di terminal:
   ```bash
   cd kampusmarket
   npm install
   ```
3. **Penting (menghindari SDK mismatch):** samakan versi paket dengan SDK Expo yang terinstall:
   ```bash
   npx expo install --fix
   ```
4. Jalankan:
   ```bash
   npx expo start
   ```
5. Scan QR code dengan Expo Go, atau tekan `a` untuk Android emulator / `i` untuk iOS simulator.

## Akun Demo untuk Login

Aplikasi memakai endpoint auth resmi DummyJSON (`/auth/login`), jadi wajib pakai akun yang memang terdaftar di sana:

| Username | Password    |
|----------|-------------|
| emilys   | emilyspass  |

Daftar akun lain bisa dilihat di https://dummyjson.com/users.

Untuk halaman **Daftar Akun**, form akan tervalidasi (nama, format email, panjang password) lalu mengirim data ke endpoint simulasi `/users/add` — sesuai ketentuan tugas yang tidak mengharuskan backend sendiri.

## Struktur Project

```
kampusmarket/
├── App.js                        # Entry point, bungkus semua Provider
├── src/
│   ├── api/productApi.js         # Semua request ke DummyJSON (produk, kategori, login, register)
│   ├── context/
│   │   ├── AuthContext.js        # State login global
│   │   └── CartContext.js        # State wishlist/keranjang global
│   ├── components/                # Komponen reusable
│   │   ├── CustomButton.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   └── StatusView.js         # Status loading/error/kosong untuk API
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js         # Katalog Produk (search + filter + FlatList)
│   │   ├── DetailProductScreen.js
│   │   ├── CartScreen.js         # Wishlist/Keranjang
│   │   └── ProfileScreen.js
│   └── navigation/
│       └── RootNavigator.js      # Stack Auth <-> Bottom Tabs + Detail Produk
```

## Pemetaan ke Ketentuan Tugas

| Ketentuan                         | Implementasi |
|------------------------------------|--------------|
| Layout (Flexbox), 3 halaman utama  | `LoginScreen`, `HomeScreen`, `DetailProductScreen` — semua pakai flexbox, responsif |
| Minimal 3 komponen reusable        | `CustomButton`, `InputField`, `ProductCard`, `StatusView` (4 komponen) |
| Lists pakai FlatList               | `HomeScreen` (produk & kategori), `CartScreen` (wishlist) |
| State & Hooks: search + filter     | `HomeScreen` — `useState` + `useMemo` supaya filter tidak lag |
| Form dengan validasi               | `LoginScreen`, `RegisterScreen` — validasi nama, format email, panjang password |
| Navigasi: tab + wajib login dulu   | `RootNavigator` — Bottom Tabs (Home, Wishlist, Profil) muncul hanya setelah `isLoggedIn` true |
| API: loading / sukses / gagal      | `StatusView` dipakai di `HomeScreen` dan `CartScreen`, try/catch di semua pemanggilan API |

## Catatan Teknis

- Environment: Expo SDK 54, React Native 0.81.
- Networking pakai `fetch` bawaan (tanpa dependency tambahan seperti axios) supaya install lebih ringan.
- State login & wishlist disimpan di memori (`useState` + Context), reset setiap kali aplikasi ditutup — sesuai kebutuhan MVP di soal.
- Semua kode sudah divalidasi sintaksnya dengan Babel sebelum dikumpulkan.

## Untuk Video Demo & Push ke GitHub

1. `git init && git add . && git commit -m "KampusMarket UAS Pemmob"`
2. Buat repo baru di GitHub, lalu `git remote add origin <url-repo-kamu>` dan `git push -u origin main`.
3. Rekam video demo: alur Register → Login → Katalog (coba search & filter kategori) → buka Detail Produk → tambah ke Wishlist → cek tab Wishlist → cek tab Profil → Logout.
