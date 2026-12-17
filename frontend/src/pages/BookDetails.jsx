import { useEffect, useState } from 'react'; import { useParams, Link } from 'react-router-dom'; import { api, getUser } from '../api'; import BookCard from '../BookCard';
export default function BookDetails() {
  const { id } = useParams(); const user = getUser();
  const [b, setB] = useState(null); const [reviews, setReviews] = useState([]); const [similar, setSimilar] = useState([]);
  const [method, setMethod] = useState('UPI'); const [msg, setMsg] = useState(null); const [rv, setRv] = useState({ rating: 5, comment: '' });
  const load = () => { api('/books/' + id).then(setB).catch(e => setMsg({ t: 'danger', m: e.message })); api('/reviews/book/' + id).then(setReviews); api('/recommend/similar/' + id).then(setSimilar); };
  useEffect(load, [id]);
  const buy = async () => { try { const d = await api('/orders', { method: 'POST', body: { ebook_id: id, method } });
    setMsg({ t: 'success', m: `${d.message}. Receipt: BOOK-ORD-${String(d.order_id).padStart(5, '0')}, Rs. ${b.price} via ${method}` }); } catch (e) { setMsg({ t: 'danger', m: e.message }); } };
  const review = async (e) => { e.preventDefault(); try { await api('/reviews', { method: 'POST', body: { ebook_id: id, ...rv } }); setRv({ rating: 5, comment: '' }); setMsg({ t: 'success', m: 'Review submitted' }); load(); } catch (er) { setMsg({ t: 'danger', m: er.message }); } };
  if (!b) return <p>{msg ? msg.m : 'Loading...'}</p>;
  return (<div>{msg && <div className={`alert alert-${msg.t}`}>{msg.m}</div>}
    <div className="bg-white border p-3 row"><div className="col-md-3 text-center">{b.cover_image ? <img src={'/uploads/' + b.cover_image} style={{ maxWidth: '100%' }} /> : <div className="text-white p-4" style={{ background: '#2c3e9e', height: 200 }}>{b.title}</div>}</div>
      <div className="col-md-9"><h4>{b.title}</h4><p className="mb-1">by {b.author} · {b.category}</p><p className="mb-1">{b.avg_rating ? '★ ' + b.avg_rating + ' / 5' : 'No ratings yet'}</p><p>{b.description}</p><h5>Rs. {b.price}</h5>
        {user ? <div className="d-flex gap-2"><select className="form-select w-auto" value={method} onChange={e => setMethod(e.target.value)}>{['UPI', 'Card', 'Net Banking', 'Easypaisa Account'].map(m => <option key={m}>{m}</option>)}</select>
          <button className="btn btn-success" onClick={buy}>Buy Book</button></div> : <Link to="/login" className="btn btn-primary">Login to buy</Link>}
        <small className="text-muted d-block mt-1">Payment is simulated for this academic project.</small></div></div>
    <h5 className="mt-4">Reviews</h5>{!reviews.length ? <p>No reviews yet.</p> : reviews.map(r => <div key={r.review_id} className="bg-white border p-2 mb-2"><b>{r.reviewer}</b> {'★'.repeat(r.rating)}<br />{r.comment}</div>)}
    {user && <form onSubmit={review} className="form-box mx-0"><h6>Write a review</h6><select className="form-select mb-2" value={rv.rating} onChange={e => setRv({ ...rv, rating: +e.target.value })}>{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} stars</option>)}</select>
      <textarea className="form-control mb-2" rows="2" value={rv.comment} onChange={e => setRv({ ...rv, comment: e.target.value })} /><button className="btn btn-primary btn-sm">Submit Review</button></form>}
    {similar.length > 0 && <><h5 className="mt-4">Similar Books</h5><div className="row">{similar.map(s => <BookCard key={s.ebook_id} b={s} />)}</div></>}</div>);
}
