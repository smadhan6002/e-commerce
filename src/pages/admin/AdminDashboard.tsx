import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Navigate } from 'react-router-dom';
import { Package, ShoppingCart, Users, Settings, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const { user, isAdmin, products, setProducts, orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState('orders');

  if (!user || !isAdmin) {
    return <Navigate to="/auth" />;
  }

  const handleStatusChange = (orderId: string, newStatus: any) => {
    updateOrderStatus(orderId, newStatus);
  };

  const handlePriceUpdate = (productId: string, newPrice: number) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, price: newPrice } : p));
  };

  return (
    <div className="admin-dashboard-page container section-padding animate-fade-in">
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.25rem' }}>Admin Panel</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Kinetic E-Commerce</p>
          </div>
          
          <nav className="dashboard-nav card">
            <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
              <ShoppingCart size={18} /> Orders
            </button>
            <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>
              <Package size={18} /> Products
            </button>
            <button className={activeTab === 'customers' ? 'active' : ''} onClick={() => setActiveTab('customers')}>
              <Users size={18} /> Customers
            </button>
            <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
              <Settings size={18} /> Settings
            </button>
          </nav>
        </aside>

        <main className="dashboard-content">
          {activeTab === 'orders' && (
            <div>
              <h2 className="section-title" style={{ marginBottom: '2rem' }}>Manage Orders</h2>
              <div className="admin-card card">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr><td colSpan={5} style={{ textAlign: 'center', padding: '2rem' }}>No orders yet</td></tr>
                    ) : (
                      orders.map(order => (
                        <tr key={order.id}>
                          <td><strong>{order.id}</strong></td>
                          <td>{new Date(order.date).toLocaleDateString()}</td>
                          <td>₹{order.total.toLocaleString('en-IN')}</td>
                          <td>
                            <span className={`status-badge ${order.status.replace(/\s+/g, '-').toLowerCase()}`}>
                              {order.status}
                            </span>
                          </td>
                          <td>
                            <select 
                              className="input-field" 
                              style={{ padding: '0.25rem 0.5rem', width: 'auto' }}
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Packed">Packed</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Out For Delivery">Out For Delivery</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 className="section-title" style={{ margin: 0 }}>Manage Products</h2>
                <button className="btn-primary">Add Product</button>
              </div>
              <div className="admin-card card" style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Brand</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <img src={product.image} alt={product.name} style={{ width: 40, height: 40, objectFit: 'contain', borderRadius: 4, backgroundColor: 'var(--bg-secondary)' }} />
                            <span style={{ fontWeight: 500 }}>{product.name}</span>
                          </div>
                        </td>
                        <td>{product.brand}</td>
                        <td>
                          <input 
                            type="number" 
                            className="input-field"
                            style={{ padding: '0.25rem 0.5rem', width: '120px' }}
                            value={product.price}
                            onChange={(e) => handlePriceUpdate(product.id, Number(e.target.value))}
                          />
                        </td>
                        <td>{product.stock}</td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="icon-btn" style={{ padding: '0.25rem' }}><Edit size={16} /></button>
                            <button className="icon-btn" style={{ padding: '0.25rem', color: 'var(--danger-color)' }}><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === 'customers' || activeTab === 'settings') && (
            <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
              <Settings size={48} style={{ color: 'var(--text-tertiary)', margin: '0 auto 1rem' }} />
              <h3>Work in Progress</h3>
              <p style={{ color: 'var(--text-secondary)' }}>This module is currently being built.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
