import { useEffect, useState } from 'react'; import { api } from '../api';
export default function AddBook() {
  const empty = { title: '', author: '', price: '', category_id: '', status: '', description: '' };
  const [f, setF] = useState(empty); const [cats, setCats] = useState([]); const [msg, setMsg] = useState(null); const [busy, setBusy] = useState(false);
  useEffect(() => { api('/books/categories').then(setCats); }, []);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setMsg(null);
    if (!f.title || !f.author || !f.price || !f.category_id || !f.status) return setMsg({ t: 'danger', m: 'Please fill all required (*) fields' });
    const fd = new FormData(); Object.entries(f).forEach(([k, v]) => fd.append(k, v));
    if (e.target.cover.files[0]) fd.append('cover', e.target.cover.files[0]); if (e.target.pdf.files[0]) fd.append('pdf', e.target.pdf.files[0]);
    setBusy(true);
    try { const d = await api('/books', { method: 'POST', body: fd }); setMsg({ t: 'success', m: d.message }); setF(empty); e.target.reset(); }
    catch (er) { setMsg({ t: 'danger', m: er.message }); } setBusy(false); };
  return (<div><h3 className="text-center">Hello, Admin</h3>
    <form className="form-box" onSubmit={submit}><h5 className="text-center">Add Books</h5>
      {msg && <div className={`alert alert-${msg.t} py-2`}>{msg.m}</div>}
      <label className="small">Book Name *</label><input className="form-control mb-2" value={f.title} onChange={set('title')} />
      <label className="small">Author Name *</label><input className="form-control mb-2" value={f.author} onChange={set('author')} />
      <label className="small">Book Price *</label><input type="number" min="0" className="form-control mb-2" value={f.price} onChange={set('price')} />
      <label className="small">Book Category *</label><select className="form-select mb-2" value={f.category_id} onChange={set('category_id')}><option value="">--- Select ---</option>{cats.map(c => <option key={c.category_id} value={c.category_id}>{c.name}</option>)}</select>
      <label className="small">Book Status *</label><select className="form-select mb-2" value={f.status} onChange={set('status')}><option value="">--- Select ---</option><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select>
      <label className="small">Description</label><textarea className="form-control mb-2" rows="2" value={f.description} onChange={set('description')} />
      <label className="small">Upload Image</label><input type="file" name="cover" accept="image/*" className="form-control mb-2" />
      <label className="small">Upload PDF</label><input type="file" name="pdf" accept="application/pdf" className="form-control mb-3" />
      <button className="btn btn-primary w-100" disabled={busy}>{busy ? 'Saving...' : 'Add Book'}</button></form></div>);
}
