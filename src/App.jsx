import Nav from './components/Nav.jsx';
import Why from './components/Why.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Team from './components/Team.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Why />
        <HowItWorks />
        <Team />
      </main>
      <Footer />
    </>
  );
}
