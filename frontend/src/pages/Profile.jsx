import { useEffect, useState } from 'react'; import { api } from '../api';
export default function Profile() {
  const [f, setF] = useState(null); const [msg, setMsg] = useState(null);
  useEffect(() => { api('/me/profile').then(d => setF({ first_name: d.cust_first_name, last_name: d.cust_last_name || '', phone: d.phone_number || '', city: d.city || '', email: d.email_id, role: d.role })); }, []);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const save = async (e) => { e.preventDefault(); try { const d = await api('/me/profile', { method: 'PUT', body: f }); setMsg({ t: 'success', m: d.message }); } catch (er) { setMsg({ t: 'danger', m: er.message }); } };
  if (!f) return <p>Loading...</p>;
  return (<form className="form-box" onSubmit={save}><h5 className="text-center">My Profile</h5>{msg && <div className={`alert alert-${msg.t} py-2`}>{msg.m}</div>}
    <label className="small">Email (cannot change)</label><input className="form-control mb-2" value={f.email} disabled /><label className="small">Role</label><input className="form-control mb-2" value={f.role} disabled />
    {[['first_name', 'First Name'], ['last_name', 'Last Name'], ['phone', 'Phone'], ['city', 'City']].map(([k, l]) => <div key={k}><label className="small">{l}</label><input className="form-control mb-2" value={f[k]} onChange={set(k)} /></div>)}
    <button className="btn btn-primary w-100">Save</button></form>);
}
