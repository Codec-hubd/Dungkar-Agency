import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tours from './pages/Tours';
import TourDetail from './pages/TourDetail';
import PlanTrip from './pages/PlanTrip';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Hotels from './pages/Hotels';
import ChatWidget from './components/ChatWidget';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/tours/:id" element={<TourDetail />} />
            <Route path="/plan" element={<PlanTrip />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<div className="pt-32 text-center text-2xl">404 - Page Not Found</div>} />
          </Routes>
        </main>
        
        {/* The Chat Widget appears on all pages except maybe admin if desired, but we'll leave it globally for now so admin can test user view too if they navigate away */}
        <ChatWidget />
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;