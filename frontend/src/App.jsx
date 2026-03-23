import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import Account from './pages/Account';
import Contact from './pages/Contact';
import Shipping from './pages/Shipping';
import Returns from './pages/Returns';
import FAQ from './pages/FAQ';
import SizeGuide from './pages/SizeGuide';
import OrderTracking from './pages/OrderTracking';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import { useCartStore } from './store/cartStore';

function App() {
  const initializeCart = useCartStore((state) => state.initializeCart);

  useEffect(() => {
    initializeCart();
  }, [initializeCart]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Header /><main className="flex-grow"><Home /></main><Footer /></>} />
        <Route path="/shop" element={<><Header /><main className="flex-grow"><Shop /></main><Footer /></>} />
        <Route path="/category/:slug" element={<><Header /><main className="flex-grow"><Shop /></main><Footer /></>} />
        <Route path="/product/:slug" element={<><Header /><main className="flex-grow"><Product /></main><Footer /></>} />
        <Route path="/cart" element={<><Header /><main className="flex-grow"><Cart /></main><Footer /></>} />
        <Route path="/wishlist" element={<><Header /><main className="flex-grow"><Wishlist /></main><Footer /></>} />
        <Route path="/checkout" element={<><Header /><main className="flex-grow"><Checkout /></main><Footer /></>} />
        <Route path="/order-success/:orderId" element={<><Header /><main className="flex-grow"><OrderSuccess /></main><Footer /></>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account/*" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/track-order" element={<OrderTracking />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
