import { useState } from 'react'; import { useNavigate } from 'react-router-dom'; import { api } from '../api';
export default function Login() {
  const [f, setF] = useState({ username: '', password: '' }); const [err, setErr] = useState(''); const nav = useNavigate();
  const submit = async (e) => { e.preventDefault(); setErr('');
    try { const d = await api('/auth/login', { method: 'POST', body: f }); localStorage.setItem('token', d.token); localStorage.setItem('user', JSON.stringify(d.user));
      nav(d.user.role === 'admin' ? '/admin' : '/dashboard'); } catch (e) { setErr(e.message); } };
  return (<form className="form-box" onSubmit={submit}><h5 className="text-center">Welcome back</h5>
    {err && <div className="alert alert-danger py-2">{err}</div>}
    <label className="form-label small">Username *</label><input className="form-control mb-2" value={f.username} onChange={e => setF({ ...f, username: e.target.value })} />
    <label className="form-label small">Password *</label><input type="password" className="form-control mb-3" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
    <button className="btn btn-primary w-100">Login</button></form>);
}
