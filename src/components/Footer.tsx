import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>KINETIC.</h3>
          <p>India's premium destination for high-performance laptops and workstations. Curated, warranted, GST compliant.</p>
        </div>
        <div className="footer-section">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/products">All Laptops</Link></li>
            <li><Link to="/category/gaming">Gaming</Link></li>
            <li><Link to="/category/workstation">Workstations</Link></li>
            <li><Link to="/category/ultrabook">Ultrabooks</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/dashboard">Track Order</Link></li>
            <li><Link to="/return-policy">Return Policy</Link></li>
            <li><Link to="/shipping-policy">Shipping</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Kinetic</Link></li>
            <li><Link to="/admin">Admin Demo</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kinetic Retail India Pvt Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
