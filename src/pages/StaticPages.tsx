import React from 'react';

export const About = () => (
  <div className="container section-padding animate-fade-in" style={{ maxWidth: '800px' }}>
    <h1 className="section-title">About Kinetic</h1>
    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
      Kinetic Retail India Pvt Ltd is India's premium destination for high-performance laptops and workstations. 
      Founded in 2024, our mission is to provide creators, professionals, and students with the best computing devices, 
      curated specifically for the Indian market. We ensure 100% genuine products, GST-compliant invoicing, and rapid delivery across the nation.
    </p>
  </div>
);

export const FAQ = () => (
  <div className="container section-padding animate-fade-in" style={{ maxWidth: '800px' }}>
    <h1 className="section-title">Frequently Asked Questions</h1>
    <div style={{ marginTop: '2rem' }}>
      <h3 style={{ marginBottom: '0.5rem' }}>Do you provide GST invoices?</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Yes, all our products come with a valid GST invoice.</p>
      
      <h3 style={{ marginBottom: '0.5rem' }}>What is the return policy?</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>We offer a 10-day no-questions-asked return policy for unopened items.</p>
    </div>
  </div>
);

export const Contact = () => (
  <div className="container section-padding animate-fade-in" style={{ maxWidth: '800px' }}>
    <h1 className="section-title">Contact Us</h1>
    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
      Email: support@kinetic-demo.com<br/>
      Phone: 1800-KINETIC (1800-546-3842)
    </p>
  </div>
);

export const Policy = ({ title }: { title: string }) => (
  <div className="container section-padding animate-fade-in" style={{ maxWidth: '800px' }}>
    <h1 className="section-title">{title}</h1>
    <p style={{ color: 'var(--text-secondary)' }}>This is a placeholder for the {title.toLowerCase()} documentation.</p>
  </div>
);
