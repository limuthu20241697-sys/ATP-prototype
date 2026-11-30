import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Why from './components/Why.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Team from './components/Team.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      {/* Lets keyboard users jump past the menu */}
      <a className="skip" href="#main">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Why />
        <HowItWorks />
        <Team />
      </main>
      <Footer />
    </>
  );
}
