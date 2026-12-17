import { Link } from 'react-router-dom';
export default function BookCard({ b }) {
  return (<div className="col-6 col-md-4 col-lg-3 mb-4"><div className="book-card">
    {b.cover_image ? <img className="book-cover" src={'/uploads/' + b.cover_image} alt={b.title} />
      : <div className="book-cover-fallback">{b.title}</div>}
    <div className="book-card-body text-start">
      <h6 className="mt-0 mb-1">{b.title}</h6><small className="author">{b.author}</small>
      <div className="book-meta"><span className="book-rating">{b.avg_rating ? '★ ' + b.avg_rating : 'New release'}</span><span className="book-price">{Number(b.price) === 0 ? 'Free' : 'Rs. ' + b.price}</span></div>
      <Link to={'/books/' + b.ebook_id} className="btn btn-primary btn-sm">View Details</Link>
    </div></div></div>);
}
