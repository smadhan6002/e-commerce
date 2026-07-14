import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import Auth from './pages/Auth';
import NotFound from './pages/NotFound';
import Search from './pages/Search';
import { About, FAQ, Contact, Policy } from './pages/StaticPages';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/category/:category" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          
          {/* Static Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Policy title="Privacy Policy" />} />
          <Route path="/terms" element={<Policy title="Terms of Service" />} />
          <Route path="/return-policy" element={<Policy title="Return Policy" />} />
          <Route path="/shipping-policy" element={<Policy title="Shipping Policy" />} />
          
          {/* Auth Routes */}
          <Route path="/auth" element={<Auth />} />
          
          {/* Customer Routes */}
          <Route path="/dashboard/*" element={<Dashboard />} />
          
          {/* Admin Routes */}
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
