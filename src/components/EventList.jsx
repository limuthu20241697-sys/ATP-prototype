// PART 4 (Hansadi) · EVENT LIST. The filter bar (search, date, city, genre, price, sort) and the grid of event cards.
// Used by two pages: the home page shows only the first 6 matches with a "More Events" button,
// and the events page (page="events") shows every match.
import { useEffect, useState } from 'react';
import events from '../data/events.js';
import { money, toDate, fullDate, monthShort, artPath } from '../lib/format.js';

const LIMIT = 6; // how many cards the home page shows

// The filters when nothing is chosen.
const emptyFilters = { q: '', date: '', city: '', genre: '', price: '', sort: 'date' };

// The values each drop-down allows, so junk in the address bar is ignored.
const allowed = {
  date: ['2027-02', '2027-03', '2027-04', '2027-05'],
  city: ['Colombo', 'Mirissa', 'Kandy', 'Galle'],
  genre: ['Electronic', 'Live music', 'Jazz'],
  price: ['3000', '5000', '10000'],
  sort: ['date', 'price'],
};

// Start with any filters that are already in the address bar (like events.html?city=Colombo).
function filtersFromAddress() {
  const params = new URLSearchParams(location.search);
  const filters = { ...emptyFilters };
  Object.keys(filters).forEach((key) => {
    const value = params.get(key);
    if (value === null) return;
    if (key === 'q' || allowed[key].includes(value)) filters[key] = value;
  });
  return filters;
}

// PART 4 (Hansadi) · One event card: photo, date badge, status chip, name, place, genre and price.
function EventCard({ e }) {
  const d = toDate(e);
  return (
    <article className="event" data-soldout={e.status === 'Sold out' ? '' : undefined}>
      <div className="photo">
        <img src={artPath(e)} alt="" width="1800" height="1200" loading="lazy" />
        <time className="event-when" dateTime={e.date} aria-label={fullDate.format(d)}><b>{d.getUTCDate()}</b><span>{monthShort.format(d)}</span></time>
        <span className="event-chip" data-state={e.status}>{e.status}</span>
      </div>
      <div className="event-body">
        {/* The booking app is not part of this site, so every event points at the sign-up form. */}
        <h3><a href="/#join">{e.name}</a></h3>
        <span className="event-place">{e.venue}, {e.city}</span>
        <div className="event-buy"><span className="event-genre">{e.genre}</span><span className="event-price">From {money(e.price)}</span></div>
      </div>
    </article>
  );
}

export default function EventList({ page }) {
  const onHomePage = page !== 'events';
  const [filters, setFilters] = useState(filtersFromAddress);

  // Change one filter (the input or drop-down's name says which).
  function handleChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  // Reset Filters: clear everything and go back to the search box.
  function handleReset() {
    setFilters(emptyFilters);
    document.getElementById('q').focus();
  }

  // Work out which events match the filters, then sort them.
  const q = filters.q.trim().toLowerCase();
  const list = events.filter((e) => (!filters.date || e.date.startsWith(filters.date))
    && (!filters.city || e.city === filters.city)
    && (!filters.genre || e.genre === filters.genre)
    && (!filters.price || e.price <= Number(filters.price))
    && (!q || `${e.name} ${e.venue} ${e.city}`.toLowerCase().includes(q)));
  if (filters.sort === 'price') list.sort((a, b) => a.price - b.price);

  const shown = onHomePage ? list.slice(0, LIMIT) : list;

  // The chosen filters go into the address bar, so the page can be shared or reloaded as it is.
  const params = new URLSearchParams();
  Object.keys(filters).forEach((key) => {
    const value = filters[key].trim();
    if (value && !(key === 'sort' && value === 'date')) params.set(key, value);
  });
  const query = params.toString() ? `?${params}` : '';
  useEffect(() => {
    history.replaceState(history.state, '', `${location.pathname}${query}${location.hash}`);
  }, [query]);

  const countText = `${list.length} ${list.length === 1 ? 'event' : 'events'} / Sri Lanka`;

  return (
    <section className={onHomePage ? 'discover' : 'discover discover-page'} id="events" aria-labelledby="discoverTitle">
      <p className="giant giant-bg" aria-hidden="true">EVENTS</p>
      <div className="wrap">
        {!onHomePage && <p className="back"><a href="/#events"><span aria-hidden="true">←</span> Back to home</a></p>}
        <div className="head">
          {onHomePage ? (
            <div>
              <p className="eyebrow"><b>02</b> / What's on</p>
              <h2 id="discoverTitle">Find your next <em>experience</em></h2>
            </div>
          ) : (
            <div>
              <p className="eyebrow">What's on</p>
              <h1 id="discoverTitle">All <em>events</em></h1>
            </div>
          )}
          <p className="result-count" id="resultCount" aria-live="polite">{countText}</p>
        </div>

        <form className="filters" id="filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="f-search"><span>Search</span>
            <input id="q" name="q" type="search" placeholder="Find your next night…" autoComplete="off" spellCheck="false" value={filters.q} onChange={handleChange} />
          </label>
          <label><span>Date</span>
            <select id="date" name="date" value={filters.date} onChange={handleChange}>
              <option value="">Any date</option><option value="2027-02">February 2027</option><option value="2027-03">March 2027</option><option value="2027-04">April 2027</option><option value="2027-05">May 2027</option>
            </select>
          </label>
          <label><span>City</span>
            <select id="city" name="city" value={filters.city} onChange={handleChange}>
              <option value="">All cities</option><option>Colombo</option><option>Mirissa</option><option>Kandy</option><option>Galle</option>
            </select>
          </label>
          <label><span>Genre</span>
            <select id="genre" name="genre" value={filters.genre} onChange={handleChange}>
              <option value="">All genres</option><option>Electronic</option><option>Live music</option><option>Jazz</option>
            </select>
          </label>
          <label><span>Price</span>
            <select id="price" name="price" value={filters.price} onChange={handleChange}>
              <option value="">Any price</option><option value="3000">Under LKR 3,000</option><option value="5000">Under LKR 5,000</option><option value="10000">Under LKR 10,000</option>
            </select>
          </label>
          <label><span>Sort</span>
            <select id="sort" name="sort" value={filters.sort} onChange={handleChange}>
              <option value="date">Soonest first</option><option value="price">Price: low to high</option>
            </select>
          </label>
        </form>

        <div className="grid" id="grid" data-limit={onHomePage ? LIMIT : undefined} hidden={list.length === 0}>
          {shown.map((e) => <EventCard e={e} key={e.name} />)}
        </div>

        {/* Home page only: more matches than fit, so offer the full list (with the same filters). */}
        {onHomePage && (
          <div className="more" id="moreWrap" hidden={list.length <= LIMIT}>
            <p id="moreCount" aria-live="polite">Showing {Math.min(LIMIT, list.length)} of {list.length}</p>
            <a className="btn btn-line" id="more" href={`/events.html${query}`}>More Events</a>
          </div>
        )}

        <div className="empty" id="empty" hidden={list.length !== 0}>
          <p>No events match these filters.</p>
          <button className="btn btn-line" id="reset" type="button" onClick={handleReset}>Reset Filters</button>
        </div>
      </div>
    </section>
  );
}
