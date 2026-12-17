import { useEffect, useState } from 'react'; import { api } from '../api';
export default function MyOrders() {
  const [o, setO] = useState(null); const [r, setR] = useState(null); useEffect(() => { api('/orders/my').then(setO); }, []);
  return (<div><h3 className="text-center">My Orders</h3>{!o ? <p>Loading...</p> : !o.length ? <p className="text-center">No orders yet.</p> :
    <div className="table-responsive bg-white"><table className="table table-blue"><thead><tr><th>Order Id</th><th>Book</th><th>Price</th><th>Payment</th><th>Date</th><th>Status</th><th>Receipt</th></tr></thead>
      <tbody>{o.map(x => <tr key={x.order_id}><td>BOOK-ORD-{String(x.order_id).padStart(5, '0')}</td><td>{x.book_name}</td><td>Rs. {x.price}</td><td>{x.payment_type}</td><td>{new Date(x.order_date).toLocaleString()}</td><td>{x.status}</td>
        <td><button className="btn btn-primary btn-sm" onClick={() => setR(x)}>View</button></td></tr>)}</tbody></table></div>}
    {r && <div className="form-box"><h5 className="text-center">Order Receipt</h5><p className="mb-1">Order: BOOK-ORD-{String(r.order_id).padStart(5, '0')}</p><p className="mb-1">Customer: {r.name}</p><p className="mb-1">Book: {r.book_name} by {r.author}</p>
      <p className="mb-1">Amount: Rs. {r.price} ({r.payment_type})</p><p className="mb-2">Status: {r.status}</p><button className="btn btn-primary btn-sm me-1" onClick={() => window.print()}>Print</button><button className="btn btn-secondary btn-sm" onClick={() => setR(null)}>Close</button></div>}</div>);
}
