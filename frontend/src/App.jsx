import { useState } from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import { getUser } from './api'; import Login from './pages/Login'; import Dashboard from './pages/Dashboard'; import AddBook from './pages/AddBook'; import Orders from './pages/Orders'; import AllBooks from './pages/AllBooks'; import Home from './pages/Home'; import Catalog from './pages/Catalog'; import BookDetails from './pages/BookDetails'; import Register from './pages/Register'; import EditBook from './pages/EditBook'; import ReviewsAdmin from './pages/ReviewsAdmin'; import CustomerDashboard from './pages/CustomerDashboard'; import Library from './pages/Library'; import MyOrders from './pages/MyOrders'; import Reader from './pages/Reader'; import Profile from './pages/Profile'; import UsersAdmin from './pages/UsersAdmin';
const Private = ({ children }) => getUser() ? children : <Navigate to="/login" />;

function Layout({ children }) {
  const user = getUser(); const nav = useNavigate();
  const logout = () => { localStorage.clear(); nav('/login'); };
  const year = new Date().getFullYear();
  return (<div className="app-shell">
    <div className="brand-bar"><h4><i className="bi bi-book-fill"></i> KitabGhar</h4>
      {user && <div><span className="btn btn-success btn-sm me-1"><i className="bi bi-person-fill"></i> {user.role === 'admin' ? 'Admin' : user.name}</span>
        <button className="btn btn-primary btn-sm" onClick={logout}><i className="bi bi-box-arrow-right"></i> Logout</button></div>}</div>
    <div className="nav-bar"><Link to={user?.role === 'admin' ? '/admin' : '/'}><i className="bi bi-house-fill"></i> Home</Link><Link to="/books">Books</Link>{user && user.role !== 'admin' && <Link to="/dashboard">My Account</Link>}{!user && <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}<Link to="/contact">Contact Us</Link><Link to="/about">About Us</Link></div>
    <main className="main-content">{children}</main>
    <footer className="footer-bar">
      <div className="footer-content">
        <div className="footer-brand">
          <h4><i className="bi bi-book-fill"></i> KitabGhar</h4>
          <p>A thoughtfully curated digital library for readers, students and lifelong learners.</p>
        </div>
        <div className="footer-links">
          <h6>Explore</h6>
          <Link to="/books">Book Catalog</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div className="footer-links">
          <h6>Connect</h6>
          <a href="mailto:support@kitabghar.com"><i className="bi bi-envelope me-2"></i>Email Support</a>
          <span><i className="bi bi-clock me-2"></i>Mon–Fri, 9 AM–6 PM</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} KitabGhar. All rights reserved.</span>
        <span>Built with care for readers.</span>
      </div>
    </footer></div>);
}
const Admin = ({ children }) => { const u = getUser(); return u?.role === 'admin' ? children : <Navigate to="/login" />; };

function ContactPage() {
  const [sent, setSent] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };
  return (
    <div className="contact-page">
      <div className="page-header"><span className="section-label">Get in touch</span><h3>How can we help?</h3><p>Our team is here to answer questions and help you make the most of KitabGhar.</p></div>
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="contact-info">
            <h4>Contact information</h4>
            <p>Reach out to us for support, feedback or project-related questions.</p>
            <a className="contact-item" href="mailto:support@kitabghar.com">
              <span className="contact-icon"><i className="bi bi-envelope"></i></span>
              <span><small>Email us</small><strong>support@kitabghar.com</strong></span>
            </a>
            <div className="contact-item">
              <span className="contact-icon"><i className="bi bi-clock"></i></span>
              <span><small>Support hours</small><strong>Monday–Friday, 9 AM–6 PM</strong></span>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><i className="bi bi-geo-alt"></i></span>
              <span><small>About the service</small><strong>Academic Digital Library</strong></span>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <form className="contact-form" onSubmit={submit}>
            <h4>Send us a message</h4>
            {sent && <div className="alert alert-success py-2">Thank you! Your message has been prepared for the KitabGhar team.</div>}
            <div className="row g-3">
              <div className="col-md-6"><label>Name</label><input className="form-control" placeholder="Your name" required /></div>
              <div className="col-md-6"><label>Email</label><input type="email" className="form-control" placeholder="you@example.com" required /></div>
              <div className="col-12"><label>Subject</label><input className="form-control" placeholder="What is your message about?" required /></div>
              <div className="col-12"><label>Message</label><textarea className="form-control" rows="5" placeholder="Tell us how we can help" required></textarea></div>
              <div className="col-12"><button type="submit" className="btn btn-primary px-4">Send Message<i className="bi bi-send ms-2"></i></button></div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const team = [
    { name: 'SK RAIHAN ALI', github: 'https://github.com/Mrincxyl' },
    { name: 'Amir Ali', github: 'https://github.com/Amir8944' },
    { name: 'Joydwip Bhuniya', github: 'https://github.com/JoydwipBhuniya' }
  ];
  return (<Layout><Routes>
    <Route path="/" element={<Home />} /><Route path="/books" element={<Catalog />} /><Route path="/books/:id" element={<BookDetails />} /><Route path="/dashboard" element={<Private><CustomerDashboard /></Private>} /><Route path="/library" element={<Private><Library /></Private>} /><Route path="/my-orders" element={<Private><MyOrders /></Private>} /><Route path="/read/:id" element={<Private><Reader /></Private>} /><Route path="/profile" element={<Private><Profile /></Private>} /><Route path="/admin/users" element={<Admin><UsersAdmin /></Admin>} />
    <Route path="/register" element={<Register />} />
    <Route path="/admin/edit-book/:id" element={<Admin><EditBook /></Admin>} /><Route path="/admin/reviews" element={<Admin><ReviewsAdmin /></Admin>} />
    <Route path="/login" element={<Login />} />
    <Route path="/admin" element={<Admin><Dashboard /></Admin>} />
    <Route path="/admin/add-book" element={<Admin><AddBook /></Admin>} />
    <Route path="/admin/books" element={<Admin><AllBooks /></Admin>} />
    <Route path="/admin/orders" element={<Admin><Orders /></Admin>} />
    <Route path="/about" element={
      <div className="about-page">
        <section className="content-hero">
          <span className="hero-eyebrow">Our story</span>
          <h1>Making knowledge more accessible.</h1>
          <p>KitabGhar is an academic ebook platform created to bring discovery, purchase and reading together in one simple digital experience.</p>
        </section>
        <section className="about-story">
          <div>
            <span className="section-label">About KitabGhar</span>
            <h2>A home for curious minds</h2>
          </div>
          <div className="about-copy">
            <p>KitabGhar helps readers explore books across programming, fiction, science, history and self-development. Our goal is to make it easy to find a title, learn about it, review it and build a personal digital library.</p>
            <p>The project combines a responsive reader experience with organized catalog management, secure account access and customer-focused features. It was developed as a complete academic project by a team passionate about technology and learning.</p>
          </div>
        </section>
        <section className="team-section">
          <div className="section-heading"><div><span className="section-label">Project team</span><h3>Meet the developers</h3></div></div>
          <div className="row g-4">
            {team.map((member, index) => <div className="col-md-4" key={member.name}>
              <article className="team-card">
                <div className="team-avatar">{String(index + 1).padStart(2, '0')}</div>
                <h4>{member.name}</h4>
                <p className="team-role">Specialization · Data Science</p>
                <a href={member.github} target="_blank" rel="noreferrer" className="github-link"><i className="bi bi-github me-2"></i>View GitHub<i className="bi bi-arrow-up-right ms-auto"></i></a>
              </article>
            </div>)}
          </div>
        </section>
      </div>
    } />
    <Route path="/contact" element={<ContactPage />} />
  </Routes></Layout>);
}
