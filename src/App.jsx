// The parts every page shares (skip link, nav, footer, pop-ups, motion effects),
// with the page for the current address in the middle.
import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import InfoModal from './components/InfoModal.jsx';
import PageEffects from './components/PageEffects.jsx';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Venues from './pages/Venues.jsx';
import Signup from './pages/Signup.jsx';

export default function App() {
  return (
    <>
      {/* Lets keyboard users jump past the menu */}
      <a className="skip" href="#main">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {/* Which page to show for which address. The old .html addresses still work. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="/events.html" element={<Events />} />
          <Route path="/venues.html" element={<Venues />} />
          <Route path="/signup.html" element={<Signup />} />
          {/* Any other address goes to the home page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <InfoModal />
      <PageEffects />
    </>
  );
}
