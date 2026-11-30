// PART 2 (Ranuga Fernando) · HERO. The first screen: a glowing star inside a slowly turning portal,
// the headline, a short line, the search box and the city shortcuts.
import { useState } from 'react';
import events from '../data/events.js';

// Every city in the events list, once each (Colombo, Mirissa, Kandy, Galle).
const cities = [...new Set(events.map((e) => e.city))];

export default function Hero() {
  const [search, setSearch] = useState(''); // what is typed in the search box

  // Pressing Find Events opens the events page with the search filled in.
  function handleSubmit(e) {
    e.preventDefault();
    const q = search.trim();
    location.href = q ? `/events.html?q=${encodeURIComponent(q)}` : '/events.html';
  }

  return (
    <section className="hero" id="top" aria-labelledby="heroTitle" data-cursor-light>
      <div className="stars" aria-hidden="true"></div>
      <p className="giant giant-hero" aria-hidden="true">VOID</p>
      <div className="portal" aria-hidden="true">
        <img className="portal-img" src="/assets/photos/void-portal.webp" alt="" width="540" height="540" />
        <div className="ring ring-a"><i className="node"></i></div>
        <div className="ring ring-b"></div>
      </div>

      <div className="hero-top">
        <p className="hero-pill rise" style={{ '--d': '0ms' }}><i aria-hidden="true"></i>{events.length} live events · Sri Lanka</p>
        <h1 id="heroTitle" aria-label="Step into the void.">
          <span className="line rise" style={{ '--d': '60ms' }}>Step into <em className="void-word">The V<img className="void-o" src="/assets/photos/void-o.webp" alt="" width="560" height="420" />id.</em></span>
        </h1>
        <p className="sub rise" style={{ '--d': '200ms' }}>Every live night in Sri Lanka, in one place. Walk through the room in 3D before you buy, then book in seconds.</p>
        <form className="hero-search rise" id="heroSearch" role="search" style={{ '--d': '270ms' }} onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="heroQ">Search events or venues</label>
          <input
            id="heroQ"
            type="search"
            placeholder="Find your next night…"
            autoComplete="off"
            spellCheck="false"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" type="submit" data-magnetic>Find Events</button>
        </form>
        <p className="hero-cities rise" style={{ '--d': '330ms' }} id="heroCities">
          {cities.map((city) => (
            <a key={city} href={`/events.html?city=${encodeURIComponent(city)}`}>{city}</a>
          ))}
        </p>
      </div>

      <div className="hero-foot rise" style={{ '--d': '400ms' }}>
        <span>6.9271° N, 79.8612° E · Colombo</span>
        <a href="#featured">Scroll to descend <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
