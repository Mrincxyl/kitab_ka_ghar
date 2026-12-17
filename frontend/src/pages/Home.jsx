import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api, getUser } from '../api'; import BookCard from '../BookCard';
export default function Home() {
  const [recent, setRecent] = useState(null); const [mine, setMine] = useState([]);
  useEffect(() => { api('/recommend/recent').then(setRecent); if (getUser()) api('/recommend/for-me').then(setMine).catch(() => {}); }, []);
  const categories = ['Programming', 'Fiction', 'Science', 'History', 'Self-Help'];
  return (<div>
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">Discover your next book</span>
        <h1>Welcome to KitabGhar</h1>
        <p>Explore a curated digital library, find memorable stories and keep every favorite book in one place.</p>
        <Link to="/books" className="btn">Browse the Catalog <i className="bi bi-arrow-right ms-2"></i></Link>
      </div>
    </section>
    <section className="category-strip" aria-label="Browse by category">
      <div className="category-strip-title"><span>Browse by</span><strong>Category</strong></div>
      {categories.map((category, index) => <Link key={category} to="/books" className="category-chip"><span>0{index + 1}</span>{category}<i className="bi bi-arrow-right"></i></Link>)}
    </section>
    {mine.length > 0 && <><div className="section-heading"><h5>Recommended for you</h5><Link to="/books">View all <i className="bi bi-arrow-right"></i></Link></div><div className="row">{mine.map(b => <BookCard key={b.ebook_id} b={b} />)}</div></>}
    <div className="section-heading"><h3>Recently Added</h3><Link to="/books">View all <i className="bi bi-arrow-right"></i></Link></div>
    {!recent ? <p>Loading...</p> : !recent.length ? <p>No books yet.</p> : <div className="row">{recent.map(b => <BookCard key={b.ebook_id} b={b} />)}</div>}
  </div>);
}
