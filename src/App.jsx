// The parts every page shares (skip link, nav, footer, pop-ups, motion effects),
// with the page for the current address in the middle.
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import InfoModal from './components/InfoModal.jsx';
import PageEffects from './components/PageEffects.jsx';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Venues from './pages/Venues.jsx';
import Signup from './pages/Signup.jsx';

// Sends an old address (like /events.html?city=Colombo) to its new one (/events?city=Colombo),
// keeping anything after the "?" so old links still open the right filters.
function Moved({ to }) {
  const { search } = useLocation();
  return <Navigate to={to + search} replace />;
}

export default function App() {
  return (
    <>
      {/* Lets keyboard users jump past the menu */}
      <a className="skip" href="#main">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {/* Which page to show for which address */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/venues" element={<Venues />} />
          <Route path="/signup" element={<Signup />} />
          {/* The old .html addresses move to the new ones */}
          <Route path="/index.html" element={<Moved to="/" />} />
          <Route path="/events.html" element={<Moved to="/events" />} />
          <Route path="/venues.html" element={<Moved to="/venues" />} />
          <Route path="/signup.html" element={<Moved to="/signup" />} />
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
