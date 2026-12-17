import { useEffect, useState } from 'react'; import { api } from '../api';
export default function ReviewsAdmin() {
  const [rows, setRows] = useState(null); const load = () => api('/reviews').then(setRows); useEffect(() => { load(); }, []);
  const toggle = async (id) => { await api(`/reviews/${id}/approve`, { method: 'PUT' }); load(); };
  const del = async (id) => { if (confirm('Delete this review?')) { await api('/reviews/' + id, { method: 'DELETE' }); load(); } };
  return (<div><h3 className="text-center">Reviews Management</h3>{!rows ? <p>Loading...</p> : !rows.length ? <p className="text-center">No reviews yet.</p> :
    <div className="table-responsive bg-white"><table className="table table-blue"><thead><tr><th>Book</th><th>User</th><th>Rating</th><th>Comment</th><th>Visible</th><th></th></tr></thead>
      <tbody>{rows.map(r => <tr key={r.review_id}><td>{r.title}</td><td>{r.reviewer}</td><td>{r.rating}★</td><td>{r.comment}</td><td>{r.approved ? 'Yes' : 'Hidden'}</td>
        <td><button className="btn btn-sm btn-warning me-1" onClick={() => toggle(r.review_id)}>{r.approved ? 'Hide' : 'Show'}</button><button className="btn btn-sm btn-danger" onClick={() => del(r.review_id)}>Delete</button></td></tr>)}</tbody></table></div>}</div>);
}
