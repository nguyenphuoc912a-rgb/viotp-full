// api.js
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001/api';
function getToken(){ return localStorage.getItem('viotp_token'); }
async function request(path, opts = {}){
  const headers = opts.headers ? {...opts.headers} : {};
  const token = getToken();
  if(token) headers['Authorization'] = `Bearer ${token}`;
  if(!headers['Content-Type'] && opts.body && !(opts.body instanceof FormData)) headers['Content-Type']='application/json';
  const res = await fetch(`${API_BASE}${path}`, {...opts, headers,
    body: opts.body && typeof opts.body !== 'string' && !(opts.body instanceof FormData) ? JSON.stringify(opts.body) : opts.body});
  const ct = res.headers.get('content-type') || '';
  if(ct.includes('application/json')){ const data = await res.json(); if(!res.ok) throw data; return data; } else { const text = await res.text(); if(!res.ok) throw { error: text }; return text; }
}
export async function register(email, password){ return request('/auth/register', { method: 'POST', body: { email, password } }); }
export async function login(email, password){ return request('/auth/login', { method: 'POST', body: { email, password } }); }
export async function me(){ return request('/auth/me', { method: 'GET' }); }
export async function fetchNumbers(){ return request('/numbers', { method: 'GET' }); }
export async function rentNumber(numberId, days = 7){ return request('/rent', { method: 'POST', body: { numberId, days } }); }
export async function fetchRentals(){ return request('/rentals', { method: 'GET' }); }
export async function createCheckoutSession(userId, amountCents){ return request('/stripe/create-checkout-session', { method: 'POST', body: { userId, amount: amountCents } }); }
