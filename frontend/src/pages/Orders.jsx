import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api } from '../api';
export default function Orders() {
  const [orders, setOrders] = useState(null); const [sel, setSel] = useState(null);
  const load = () => api('/orders').then(setOrders); useEffect(() => { load(); }, []);
  const update = async (id, status) => { await api(`/orders/${id}/status`, { method: 'PUT', body: { status } }); setSel(null); load(); };
  return (<div className="text-center"><Link to="/admin" className="btn btn-primary btn-sm mb-2">← Home Page</Link><h3>Hello, Admin</h3>
    {!orders ? <p>Loading...</p> : !orders.length ? <p>No orders yet.</p> :
    <div className="table-responsive bg-white text-start"><table className="table table-blue table-sm"><thead><tr><th>Order Id</th><th>Name</th><th>Email</th><th>Phone</th><th>Book Name</th><th>Author</th><th>Price</th><th>Payment</th><th>Order Time</th><th>Status</th><th>Show</th></tr></thead>
      <tbody>{orders.map(o => <tr key={o.order_id}><td><b>BOOK-ORD-{String(o.order_id).padStart(5, '0')}</b></td><td>{o.name}</td><td>{o.email}</td><td>{o.phone}</td><td>{o.book_name}</td><td>{o.author}</td><td>Rs. {o.price}</td><td>{o.payment_type}</td><td>{new Date(o.order_date).toLocaleString()}</td><td>{o.status}</td>
        <td><button className="btn btn-primary btn-sm" onClick={() => setSel(o)}><i className="bi bi-eye-fill"></i> Show</button></td></tr>)}</tbody></table></div>}
    {sel && <div className="form-box text-start"><h6>Order #{sel.order_id} – {sel.book_name}</h6><p className="small mb-2">Customer: {sel.name} ({sel.email})<br />Paid via {sel.payment_type}: Rs. {sel.price}</p>
      <label className="small">Update status</label><div className="d-flex gap-1 mt-1">{['pending', 'completed', 'cancelled'].map(s => <button key={s} className={`btn btn-sm ${sel.status === s ? 'btn-secondary' : 'btn-outline-primary'}`} onClick={() => update(sel.order_id, s)}>{s}</button>)}</div>
      <button className="btn btn-link btn-sm" onClick={() => setSel(null)}>Close</button></div>}</div>);
}
