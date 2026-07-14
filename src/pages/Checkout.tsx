import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, addOrder, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  });

  if (cart.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const newOrder = {
        id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        date: new Date().toISOString(),
        items: [...cart],
        total: cartTotal,
        status: 'Confirmed' as const,
        shippingDetails: formData
      };
      
      addOrder(newOrder);
      clearCart();
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="checkout-success container section-padding text-center animate-fade-in">
        <CheckCircle size={64} style={{ color: 'var(--success-color)', margin: '0 auto 1.5rem' }} />
        <h1 style={{ marginBottom: '1rem' }}>Payment Successful!</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Thank you for your order. We've sent a confirmation email to {formData.email}.
        </p>
        <button className="btn-primary" onClick={() => navigate('/dashboard')}>
          View Order Tracking
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page container section-padding animate-fade-in">
      <h1 className="section-title">Checkout</h1>
      
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="checkout-section">
            <h3 style={{ marginBottom: '1rem' }}>Contact Information</h3>
            <div className="form-row">
              <input type="text" name="firstName" placeholder="First Name" className="input-field" required onChange={handleInputChange} />
              <input type="text" name="lastName" placeholder="Last Name" className="input-field" required onChange={handleInputChange} />
            </div>
            <div className="form-row">
              <input type="email" name="email" placeholder="Email" className="input-field" defaultValue={formData.email} required onChange={handleInputChange} />
              <input type="tel" name="phone" placeholder="Phone Number" className="input-field" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="checkout-section">
            <h3 style={{ marginBottom: '1rem' }}>Shipping Address</h3>
            <div className="form-group">
              <input type="text" name="address" placeholder="Address Line 1" className="input-field" required onChange={handleInputChange} />
            </div>
            <div className="form-row">
              <input type="text" name="city" placeholder="City" className="input-field" required onChange={handleInputChange} />
              <input type="text" name="state" placeholder="State" className="input-field" required onChange={handleInputChange} />
              <input type="text" name="pincode" placeholder="Pincode" className="input-field" required onChange={handleInputChange} />
            </div>
          </div>

          <div className="checkout-section">
            <h3 style={{ marginBottom: '1rem' }}>Payment Method</h3>
            <div className="payment-options">
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="card" defaultChecked onChange={handleInputChange} />
                <span>Credit / Debit Card</span>
              </label>
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="upi" onChange={handleInputChange} />
                <span>UPI (Google Pay, PhonePe)</span>
              </label>
              <label className="payment-option">
                <input type="radio" name="paymentMethod" value="emi" onChange={handleInputChange} />
                <span>No-Cost EMI</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isProcessing}>
            {isProcessing ? 'Processing Payment...' : `Pay ₹${cartTotal.toLocaleString('en-IN')}`}
          </button>
        </form>

        <div className="checkout-summary">
          <div className="cart-summary">
            <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
            <div className="mini-cart-items">
              {cart.map(item => (
                <div key={item.id} className="mini-cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="mini-item-details">
                    <span className="name">{item.name}</span>
                    <span className="qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="price">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" style={{ borderTop: '1px solid var(--border-light)', margin: '1rem 0' }}></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
