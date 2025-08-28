import React from 'react';
import * as api from '../api';
const AuthContext = React.createContext();
export function AuthProvider({ children }){
  const [user,setUser]=React.useState(null); const [loading,setLoading]=React.useState(true);
  async function loadMe(){ const token = localStorage.getItem('viotp_token'); if(!token){ setLoading(false); return; } try{ const res = await api.me(); setUser(res.user);}catch(e){ localStorage.removeItem('viotp_token'); setUser(null);} finally{ setLoading(false);} }
  React.useEffect(()=>{ loadMe(); }, []);
  async function login(email,password){ const res=await api.login(email,password); localStorage.setItem('viotp_token', res.token); setUser(res.user); return res.user; }
  async function register(email,password){ return api.register(email,password); }
  function logout(){ localStorage.removeItem('viotp_token'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login, register, logout, refresh: loadMe }}>{children}</AuthContext.Provider>;
}
export function useAuth(){ return React.useContext(AuthContext); }
