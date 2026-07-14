import React from 'react';
import { useStore } from '../context/StoreContext';
import { Navigate, Link } from 'react-router-dom';
import { Package, User, LogOut, CheckCircle, Clock, Truck, Home } from 'lucide-react';

const TrackingTimeline = ({ status }: { status: string }) => {
  const stages = ['Confirmed', 'Packed', 'Shipped', 'Out For Delivery', 'Delivered'];
  const currentIndex = stages.indexOf(status);

  return (
    <div className="tracking-timeline">
      {stages.map((stage, index) => {
        const isCompleted = index <= currentIndex;
        const isActive = index === currentIndex;
        
        return (
          <div key={stage} className={`timeline-stage ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
            <div className="timeline-icon">
              {isCompleted ? <CheckCircle size={16} /> : <div className="dot"></div>}
            </div>
            <div className="timeline-content">
              <span className="stage-name">{stage}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Dashboard = () => {
  const { user, setUser, orders } = useStore();

  if (!user) {
    return <Navigate to="/auth" />;
  }

  return (
    <div className="dashboard-page container section-padding animate-fade-in">
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="user-profile-summary card" style={{ padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
            <div className="avatar" style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 600 }}>
              {user.name.charAt(0)}
            </div>
            <h3 style={{ marginBottom: '0.25rem' }}>{user.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{user.email}</p>
          </div>
          
          <nav className="dashboard-nav card">
            <Link to="/dashboard" className="active"><Package size={18} /> My Orders</Link>
            <Link to="/dashboard/profile"><User size={18} /> Profile Details</Link>
            <button className="logout-btn" onClick={() => setUser(null)}>
              <LogOut size={18} /> Sign Out
            </button>
          </nav>
        </aside>

        <main className="dashboard-content">
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>Order History</h2>
          
          {orders.length === 0 ? (
            <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
              <Package size={48} style={{ color: 'var(--text-tertiary)', margin: '0 auto 1rem' }} />
              <h3>No orders yet</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>You haven't placed any orders.</p>
              <Link to="/products" className="btn-primary">Start Shopping</Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card card">
                  <div className="order-header">
                    <div className="order-meta">
                      <span className="order-id">Order {order.id}</span>
                      <span className="order-date">Placed on {new Date(order.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="order-total">
                      Total: ₹{order.total.toLocaleString('en-IN')}
                    </div>
                  </div>
                  
                  <TrackingTimeline status={order.status} />
                  
                  <div className="order-items-preview">
                    <h4 style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Items in this order:</h4>
                    {order.items.map(item => (
                      <div key={item.id} className="mini-cart-item" style={{ marginBottom: '0.5rem' }}>
                        <img src={item.image} alt={item.name} />
                        <div className="mini-item-details">
                          <span className="name">{item.name}</span>
                          <span className="qty">Qty: {item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
