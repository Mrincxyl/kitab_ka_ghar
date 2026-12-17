import { useEffect, useState } from 'react'; import { api } from '../api'; import BookCard from '../BookCard';
export default function Catalog() {
  const [books, setBooks] = useState(null); const [cats, setCats] = useState([]); const [q, setQ] = useState(''); const [cat, setCat] = useState('');
  useEffect(() => { api('/books/categories').then(setCats); }, []);
  useEffect(() => { setBooks(null); api(`/books?q=${encodeURIComponent(q)}&category=${cat}`).then(b => setBooks(b.filter(x => x.status === 'published'))); }, [q, cat]);
  return (<div><div className="page-header"><h3>Books Catalog</h3><p>Find a book for every mood and every moment.</p></div>
    <div className="catalog-toolbar row g-2"><div className="col-md-8"><div className="input-group"><span className="input-group-text bg-transparent border-0"><i className="bi bi-search"></i></span><input className="form-control" placeholder="Search by title or author" value={q} onChange={e => setQ(e.target.value)} /></div></div>
      <div className="col-md-4"><select className="form-select" value={cat} onChange={e => setCat(e.target.value)}><option value="">All Categories</option>{cats.map(c => <option key={c.category_id} value={c.category_id}>{c.name}</option>)}</select></div></div>
    {!books ? <p>Loading...</p> : !books.length ? <p className="text-center">No results found</p> : <div className="row">{books.map(b => <BookCard key={b.ebook_id} b={b} />)}</div>}</div>);
}
