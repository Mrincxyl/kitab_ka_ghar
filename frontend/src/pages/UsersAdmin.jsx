import { useEffect, useState } from 'react'; import { api } from '../api';
export default function UsersAdmin() {
  const [u, setU] = useState(null); const [err, setErr] = useState(''); const load = () => api('/users').then(setU); useEffect(() => { load(); }, []);
  const role = async (id, r) => { setErr(''); try { await api(`/users/${id}/role`, { method: 'PUT', body: { role: r } }); load(); } catch (e) { setErr(e.message); } };
  const del = async (x) => { if (!confirm('Delete user ' + x.name + '?')) return; setErr(''); try { await api('/users/' + x.customer_id, { method: 'DELETE' }); load(); } catch (e) { setErr(e.message); } };
  return (<div><h3 className="text-center">User Management</h3>{err && <div className="alert alert-danger py-2">{err}</div>}{!u ? <p>Loading...</p> :
    <div className="table-responsive bg-white"><table className="table table-blue"><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th></th></tr></thead>
      <tbody>{u.map(x => <tr key={x.customer_id}><td>{x.customer_id}</td><td>{x.name}</td><td>{x.email}</td>
        <td><select className="form-select form-select-sm" value={x.role} onChange={e => role(x.customer_id, e.target.value)}><option>admin</option><option>author</option><option>customer</option></select></td>
        <td>{new Date(x.created_at).toLocaleDateString()}</td><td><button className="btn btn-danger btn-sm" onClick={() => del(x)}>Delete</button></td></tr>)}</tbody></table></div>}</div>);
}
