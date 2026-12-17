import { useEffect, useState } from 'react'; import { api } from '../api'; import { Link } from 'react-router-dom';
export default function AllBooks() {
  const [books, setBooks] = useState(null); const [q, setQ] = useState('');
  const load = () => api('/books?q=' + encodeURIComponent(q)).then(setBooks);
  useEffect(() => { load(); }, []);
  const del = async (b) => { if (!confirm(`Delete "${b.title}"?`)) return;
    try { await api('/books/' + b.ebook_id, { method: 'DELETE' }); load(); } catch (e) { alert(e.message); } };
  return (<div><h3 className="text-center">All Books</h3>
    <div className="input-group mb-3"><input className="form-control" placeholder="Search title or author" value={q} onChange={e => setQ(e.target.value)} /><button className="btn btn-primary" onClick={load}>Search</button></div>
    {!books ? <p>Loading...</p> : !books.length ? <p className="text-center">No books found.</p> :
    <div className="table-responsive bg-white"><table className="table table-blue"><thead><tr><th>ID</th><th>Title</th><th>Author</th><th>Category</th><th>Price</th><th>Status</th><th></th></tr></thead>
      <tbody>{books.map(b => <tr key={b.ebook_id}><td>{b.ebook_id}</td><td>{b.title}</td><td>{b.author}</td><td>{b.category}</td><td>Rs. {b.price}</td><td>{b.status}</td>
        <td><Link to={'/admin/edit-book/' + b.ebook_id} className="btn btn-primary btn-sm me-1">Edit</Link><button className="btn btn-danger btn-sm" onClick={() => del(b)}>Delete</button></td></tr>)}</tbody></table></div>}</div>);
}
