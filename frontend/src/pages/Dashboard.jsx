import { useEffect, useState } from 'react'; import { Link, useNavigate } from 'react-router-dom'; import { api } from '../api';
export default function Dashboard() {
  const [s, setS] = useState(null); const nav = useNavigate();
  useEffect(() => { api('/orders/stats').then(setS).catch(() => {}); }, []);
  const logout = () => { localStorage.clear(); nav('/login'); };
  const metrics = s ? [
    { label: 'Total Books', value: s.books, icon: 'bi-journals', tone: 'blue' },
    { label: 'Registered Users', value: s.users, icon: 'bi-person-lines-fill', tone: 'green' },
    { label: 'Orders', value: s.orders, icon: 'bi-bag-check', tone: 'gold' },
    { label: 'Revenue', value: 'Rs. ' + Number(s.revenue).toLocaleString(), icon: 'bi-cash-stack', tone: 'purple' }
  ] : [];
  const actions = [
    { to: '/admin/add-book', icon: 'bi-plus-circle', title: 'Add a Book', text: 'Create a new catalog entry', tone: 'blue' },
    { to: '/admin/books', icon: 'bi-bookshelf', title: 'Manage Books', text: 'Edit, search or remove titles', tone: 'green' },
    { to: '/admin/orders', icon: 'bi-box-seam', title: 'View Orders', text: 'Review payments and status', tone: 'gold' },
    { to: '/admin/users', icon: 'bi-people', title: 'Manage Users', text: 'Review customer accounts', tone: 'purple' },
    { to: '/admin/reviews', icon: 'bi-chat-square-text', title: 'Moderate Reviews', text: 'Keep catalog feedback useful', tone: 'coral' }
  ];
  return (<div className="dashboard-page">
    <div className="dashboard-header">
      <div><span className="section-label">Administration</span><h2>Good to see you, Admin</h2><p>Monitor your library and manage the KitabGhar platform.</p></div>
      <button className="btn dashboard-logout" onClick={logout}><i className="bi bi-box-arrow-right me-2"></i>Sign out</button>
    </div>
    {s && <div className="row g-3 mb-4">{metrics.map(metric =>
      <div className="col-6 col-lg-3" key={metric.label}><div className={`metric-card metric-${metric.tone}`}>
        <span className="metric-icon"><i className={'bi ' + metric.icon}></i></span>
        <div><small>{metric.label}</small><strong>{metric.value}</strong></div>
      </div></div>)}</div>}
    <div className="section-heading"><div><span className="section-label">Workspace</span><h3>Quick actions</h3></div></div>
    <div className="row g-3">
      {actions.map(action => <div className="col-sm-6 col-lg-4" key={action.to}>
        <Link to={action.to} className="action-card">
          <span className={'action-icon action-' + action.tone}><i className={'bi ' + action.icon}></i></span>
          <span className="action-copy"><strong>{action.title}</strong><small>{action.text}</small></span>
          <i className="bi bi-arrow-right action-arrow"></i>
        </Link>
      </div>)}
    </div>
  </div>);
}
