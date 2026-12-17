import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api, getUser } from '../api';
export default function CustomerDashboard() {
  const [n, setN] = useState([]); const [library, setLibrary] = useState([]); const [orders, setOrders] = useState([]);
  const load = () => api('/me/notifications').then(setN); useEffect(() => { load(); api('/me/library').then(setLibrary).catch(() => {}); api('/orders/my').then(setOrders).catch(() => {}); }, []);
  const read = async () => { await api('/me/notifications/read', { method: 'PUT' }); load(); };
  const unread = n.filter(x => !x.is_read).length;
  const cards = [
    { to: '/library', icon: 'bi-book-half', title: 'My Library', text: library.length + ' owned book' + (library.length === 1 ? '' : 's'), tone: 'blue' },
    { to: '/my-orders', icon: 'bi-bag-check', title: 'My Orders', text: orders.length + ' recent order' + (orders.length === 1 ? '' : 's'), tone: 'gold' },
    { to: '/profile', icon: 'bi-person', title: 'My Profile', text: 'Manage account details', tone: 'green' },
    { to: '/books', icon: 'bi-search', title: 'Browse Books', text: 'Discover your next read', tone: 'purple' }
  ];
  return (<div className="dashboard-page">
    <div className="dashboard-header customer-header">
      <div><span className="section-label">My account</span><h2>Welcome back, {getUser().name}</h2><p>Continue reading and keep track of your collection.</p></div>
      <Link to="/books" className="btn dashboard-primary"><i className="bi bi-compass me-2"></i>Explore books</Link>
    </div>
    <div className="row g-3 mb-4">{cards.map(card => <div className="col-6 col-lg-3" key={card.to}>
      <Link to={card.to} className="customer-stat-card"><span className={'customer-stat-icon action-' + card.tone}><i className={'bi ' + card.icon}></i></span><strong>{card.title}</strong><small>{card.text}</small></Link>
    </div>)}</div>
    <div className="notifications-panel">
      <div className="notifications-heading"><div><span className="section-label">Updates</span><h3>Notifications {unread > 0 && <span className="notification-count">{unread}</span>}</h3></div><button className="btn btn-sm btn-outline-secondary" onClick={read} disabled={!unread}>Mark all read</button></div>
      {!n.length ? <div className="notification-empty"><i className="bi bi-bell"></i><p>You are all caught up.</p></div> : n.map(x => <div key={x.notification_id} className={'notification-item ' + (x.is_read ? '' : 'unread')}>
        <span className="notification-dot"></span><div><p>{x.message}</p><small>{new Date(x.created_at).toLocaleString()}</small></div>
      </div>)}
    </div>
  </div>);
}
