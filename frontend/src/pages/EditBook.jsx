import { useEffect, useState } from 'react'; import { useParams, useNavigate } from 'react-router-dom'; import { api } from '../api';
export default function EditBook() {
  const { id } = useParams(); const nav = useNavigate(); const [f, setF] = useState(null); const [cats, setCats] = useState([]); const [err, setErr] = useState('');
  useEffect(() => { api('/books/categories').then(setCats); api('/books/' + id).then(setF); }, [id]);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); const fd = new FormData();
    ['title', 'author', 'price', 'category_id', 'status', 'description'].forEach(k => fd.append(k, f[k] ?? ''));
    if (e.target.cover.files[0]) fd.append('cover', e.target.cover.files[0]); if (e.target.pdf.files[0]) fd.append('pdf', e.target.pdf.files[0]);
    try { await api('/books/' + id, { method: 'PUT', body: fd }); nav('/admin/books'); } catch (er) { setErr(er.message); } };
  if (!f) return <p>Loading...</p>;
  return (<form className="form-box" onSubmit={submit}><h5 className="text-center">Edit Book</h5>{err && <div className="alert alert-danger py-2">{err}</div>}
    <label className="small">Book Name</label><input className="form-control mb-2" value={f.title} onChange={set('title')} required />
    <label className="small">Author</label><input className="form-control mb-2" value={f.author} onChange={set('author')} required />
    <label className="small">Price</label><input type="number" className="form-control mb-2" value={f.price} onChange={set('price')} required />
    <label className="small">Category</label><select className="form-select mb-2" value={f.category_id} onChange={set('category_id')}>{cats.map(c => <option key={c.category_id} value={c.category_id}>{c.name}</option>)}</select>
    <label className="small">Status</label><select className="form-select mb-2" value={f.status} onChange={set('status')}><option>published</option><option>draft</option><option>archived</option></select>
    <label className="small">Description</label><textarea className="form-control mb-2" value={f.description || ''} onChange={set('description')} />
    <label className="small">New Image (optional)</label><input type="file" name="cover" className="form-control mb-2" /><label className="small">New PDF (optional)</label><input type="file" name="pdf" className="form-control mb-3" />
    <button className="btn btn-primary w-100">Save Changes</button></form>);
}
