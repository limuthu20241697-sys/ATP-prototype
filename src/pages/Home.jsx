// The home page (index.html): every section, top to bottom.
import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import HotSlider from '../components/HotSlider.jsx';
import VenueView from '../components/VenueView.jsx';
import EventList from '../components/EventList.jsx';
import Why from '../components/Why.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import Team from '../components/Team.jsx';
import Newsletter from '../components/Newsletter.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'Void · Live events in Sri Lanka, seen in 3D';
  }, []);

  return (
    <>
      <Hero />
      <Marquee id="marquee" />
      <HotSlider />
      <VenueView />
      <EventList page="home" />
      <Marquee id="marquee2" />
      <Why />
      <HowItWorks />
      <Team />
      <Newsletter />
    </>
  );
}
