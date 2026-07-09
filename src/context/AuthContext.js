// src/context/AuthContext.js
// Menyimpan status login secara global supaya RootNavigator tahu
// harus menampilkan halaman Auth (Login/Register) atau MainTabs.
//
// Catatan: DummyJSON adalah API simulasi -> endpoint /users/add TIDAK benar-benar
// menyimpan user baru, jadi akun hasil Register tidak akan pernah bisa dipakai
// login lewat endpoint /auth/login mereka. Supaya fitur Daftar Akun benar-benar
// berfungsi, akun baru disimpan secara lokal (di memori aplikasi) dan dicek saat
// login, selain tetap mendukung akun demo bawaan DummyJSON (mis. emilys/emilyspass).

import React, { createContext, useContext, useMemo, useState } from 'react';
import { loginUser } from '../api/productApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Akun-akun yang didaftarkan sendiri lewat halaman Register, key = username.
  const [localUsers, setLocalUsers] = useState({});

  const register = async ({ fullName, username, email, password }) => {
    const key = username.toLowerCase();
    if (localUsers[key]) {
      throw new Error('Username sudah dipakai, coba username lain');
    }

    const [firstName, ...rest] = fullName.split(' ');
    const newUser = {
      id: `local-${Date.now()}`,
      username,
      password,
      firstName: firstName || fullName,
      lastName: rest.join(' '),
      email,
      image: 'https://dummyjson.com/icon/user/128',
      gender: '-',
    };

    setLocalUsers((prev) => ({ ...prev, [key]: newUser }));
    return newUser;
  };

  const login = async (username, password) => {
    const key = username.toLowerCase();
    const localMatch = localUsers[key];

    if (localMatch) {
      if (localMatch.password !== password) {
        throw new Error('Username atau password salah');
      }
      setUser(localMatch);
      setIsLoggedIn(true);
      return localMatch;
    }

    // Bukan akun lokal -> coba sebagai akun demo resmi DummyJSON.
    // Melempar error ke pemanggil (LoginScreen) supaya bisa ditampilkan di UI.
    const result = await loginUser(username, password);
    setUser(result);
    setIsLoggedIn(true);
    return result;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const value = useMemo(
    () => ({ user, isLoggedIn, login, register, logout }),
    [user, isLoggedIn, localUsers]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
