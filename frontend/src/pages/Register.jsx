import { useState } from 'react'; import { useNavigate } from 'react-router-dom'; import { api } from '../api';
export default function Register() {
  const [f, setF] = useState({ first_name: '', username: '', email: '', password: '' }); const [err, setErr] = useState(''); const nav = useNavigate();
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setErr('');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Enter a valid email'); if (f.password.length < 6) return setErr('Password must be at least 6 characters');
    try { await api('/auth/register', { method: 'POST', body: f }); alert('Registered! Please login.'); nav('/login'); } catch (e) { setErr(e.message); } };
  return (<form className="form-box" onSubmit={submit}><h5 className="text-center">Create your account</h5>{err && <div className="alert alert-danger py-2">{err}</div>}
    {[['first_name', 'Name'], ['username', 'Username'], ['email', 'Email'], ['password', 'Password']].map(([k, l]) => <div key={k}><label className="small">{l} *</label><input type={k === 'password' ? 'password' : 'text'} className="form-control mb-2" value={f[k]} onChange={set(k)} /></div>)}
    <button className="btn btn-primary w-100">Register</button></form>);
}
