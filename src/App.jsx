import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './lib/store.jsx';
import { AuthProvider } from './lib/auth.jsx';
import SignInModal from './components/SignInModal.jsx';
import MyTrips from './pages/MyTrips.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Destinations from './pages/Destinations.jsx';
import Packages from './pages/Packages.jsx';
import PackageDetail from './pages/PackageDetail.jsx';
import Enquiry from './pages/Enquiry.jsx';
import Booking from './pages/Booking.jsx';
import Saved from './pages/Saved.jsx';
import Stories from './pages/Stories.jsx';
import StoryDetail from './pages/StoryDetail.jsx';
import Admin from './pages/Admin.jsx';
import About from './pages/About.jsx';
import Faq from './pages/Faq.jsx';
import Gallery from './pages/Gallery.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <AuthProvider>
      <div className="flex min-h-screen flex-col">
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:slug" element={<PackageDetail />} />
            <Route path="/book/:slug" element={<Booking />} />
            <Route path="/saved" element={<Saved />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/stories/:slug" element={<StoryDetail />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/my-trips" element={<MyTrips />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <SignInModal />
      </div>
    </AuthProvider>
    </StoreProvider>
  );
}
