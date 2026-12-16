import { useState } from 'react';
import { AuthContext } from './AuthContext';

const storge_Key = 'kayfa';

function loadAuth() {
  const saved = localStorage.getItem('storge_Key');
  return saved ? JSON.parse(saved) : { user: null, token: null };
}

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadAuth);

  function login(data) {
    const { accessToken, ...user } = data;
    const next = { user, token: accessToken };
    localStorage.setItem(storge_Key, JSON.stringify(next));
    setAuth(next);
  }

  function Logout() {
    localStorage.removeItem(storge_Key);
    setAuth({ user: null, token: null });
  }

  const value = { user: auth.user, token: auth.token, login, Logout };

  return <AuthContext value={value}>{children}</AuthContext>;
}
