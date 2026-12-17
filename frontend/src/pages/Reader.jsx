import { useEffect, useState } from 'react'; import { useParams } from 'react-router-dom'; import { api } from '../api';
export default function Reader() {
  const { id } = useParams(); const [b, setB] = useState(null); const [page, setPage] = useState(1); const [err, setErr] = useState(''); const [msg, setMsg] = useState('');
  useEffect(() => { api('/me/read/' + id).then(d => { setB(d); setPage(d.last_page); }).catch(e => setErr(e.message)); }, [id]);
  const go = (p) => { p = Math.max(1, p || 1); setPage(p); api('/me/progress', { method: 'PUT', body: { ebook_id: id, last_page: p } }); };  // progress saved on every page change
  const mark = async () => { await api('/me/bookmarks', { method: 'POST', body: { ebook_id: id, page_no: page } }); const d = await api('/me/read/' + id); setB(d); setMsg('Bookmarked page ' + page); };
  const unmark = async (bid) => { await api('/me/bookmarks/' + bid, { method: 'DELETE' }); setB(await api('/me/read/' + id)); };
  if (err) return <div className="alert alert-danger">{err}</div>; if (!b) return <p>Loading...</p>;
  if (!b.has_pdf) return <div className="alert alert-warning">No PDF has been uploaded for this book yet.</div>;
  return (<div><h4>{b.title}</h4>{msg && <div className="alert alert-success py-1">{msg}</div>}
    <div className="d-flex gap-2 mb-2 flex-wrap"><button className="btn btn-primary btn-sm" onClick={() => go(page - 1)}>← Prev</button>
      <input type="number" min="1" className="form-control form-control-sm w-auto" value={page} onChange={e => go(+e.target.value)} /><button className="btn btn-primary btn-sm" onClick={() => go(page + 1)}>Next →</button>
      <button className="btn btn-success btn-sm" onClick={mark}><i className="bi bi-bookmark-plus"></i> Bookmark</button></div>
    <div className="row"><div className="col-md-9"><iframe key={page} title="reader" style={{ width: '100%', height: '75vh', border: '1px solid #ccc' }} src={`/api/me/file/${id}?token=${localStorage.getItem('token')}#page=${page}`} /></div>
      <div className="col-md-3"><h6>Bookmarks</h6>{!b.bookmarks.length ? <small>None yet</small> : b.bookmarks.map(m => <div key={m.bookmark_id} className="d-flex justify-content-between bg-white border p-1 mb-1">
        <a href="#" onClick={e => { e.preventDefault(); go(m.page_no); }}>Page {m.page_no}</a><a href="#" className="text-danger" onClick={e => { e.preventDefault(); unmark(m.bookmark_id); }}>✕</a></div>)}</div></div></div>);
}
