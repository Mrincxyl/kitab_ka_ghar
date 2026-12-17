import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api } from '../api';
export default function Library() {
  const [books, setBooks] = useState(null); useEffect(() => { api('/me/library').then(setBooks); }, []);
  return (<div><h3 className="text-center">My Library</h3>{!books ? <p>Loading...</p> : !books.length ? <p className="text-center">You have no books yet. <Link to="/books">Browse the catalog</Link></p> :
    <div className="row">{books.map(b => <div className="col-6 col-md-3 mb-3" key={b.ebook_id}><div className="bg-white border p-2 text-center">
      {b.cover_image ? <img src={'/uploads/' + b.cover_image} style={{ height: 140, maxWidth: '100%' }} /> : <div className="text-white p-3" style={{ background: '#2c3e9e', height: 140 }}>{b.title}</div>}
      <h6 className="mt-2 mb-0">{b.title}</h6><small>{b.author}</small><div className="small text-muted">Last page: {b.last_page}</div>
      {b.has_pdf ? <Link to={'/read/' + b.ebook_id} className="btn btn-primary btn-sm mt-1">Read</Link> : <small className="text-muted">PDF not available</small>}</div></div>)}</div>}</div>);
}
