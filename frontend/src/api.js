export async function api(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }), ...(token && { Authorization: 'Bearer ' + token }) };
  const res = await fetch('/api' + url, { ...options, headers, body: options.body && !(options.body instanceof FormData) ? JSON.stringify(options.body) : options.body });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}
export const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');
