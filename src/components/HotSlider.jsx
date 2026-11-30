// ===== PART 2 (Ranuga Fernando) · OUT OF THE DARK (the Hot right now slider) =====
// The current event on the left, cards for the events still to come on the right.
// The first card is the next event. When it is time, that card opens up into the full-screen photo,
// the other cards slide along one place, and the event that was on show joins the end of the row.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import events from '../data/events.js';
import { money, toDate, longDate, artPath } from '../lib/format.js';

const hotList = events.filter((e) => e.status !== 'Sold out' && e.status !== 'Registering interest');
const HOT_MS = 5000; // how long each event stays on screen (5 seconds); the opening itself takes 0.7 seconds
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 900px)');
const canHover = matchMedia('(hover: hover)').matches;

// Split a name in the middle so the headline can slide in one line at a time.
function splitName(name) {
  const words = name.split(' ');
  if (words.length < 2) return [name];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
}

export default function HotSlider() {
  const [at, setAt] = useState(0); // which event is on show
  const [fromOpen, setFromOpen] = useState(false); // true when a card just opened into the big photo
  const [textOut, setTextOut] = useState(false); // fades the text out while a card opens
  const [bg, setBg] = useState({ a: artPath(hotList[0]), b: artPath(hotList[0]), on: 'b', instant: false }); // two photos that cross-fade
  const [timerRound, setTimerRound] = useState(0); // bumped to restart the timer

  const box = useRef(null); // the whole section
  const rail = useRef(null);
  const track = useRef(null); // the row of cards
  const opener = useRef(null); // the copy of the photo that grows out of the first card
  const busy = useRef(false); // true while a card is opening
  const drag = useRef(null); // where a drag started
  const dragged = useRef(false); // true if the last press was a drag (so it is not also a click)

  const e = hotList[at];
  const note = e.status === 'Selling fast' ? 'Selling fast, so grab yours before it goes.' : 'Tickets are on sale now.';
  // The cards: the events still to come, the next one first.
  const order = [];
  for (let k = 1; k < hotList.length; k++) order.push((at + k) % hotList.length);

  // Move the row of cards without it sliding.
  function jumpTrack() {
    track.current.classList.add('is-dragging');
    track.current.style.transform = '';
    void track.current.offsetWidth;
    track.current.classList.remove('is-dragging');
  }

  // Show an event: new text, new background photo, new row of cards.
  function applyHot(target, opened) {
    setAt(target);
    setFromOpen(opened);
    setTextOut(false);
    const photo = artPath(hotList[target]);
    // Put the new photo in whichever of the two is hidden, then fade it in.
    setBg((old) => (old.on === 'a' ? { a: old.a, b: photo, on: 'b', instant: opened } : { a: photo, b: old.b, on: 'a', instant: opened }));
  }

  // The first card opens up into the full-screen photo, and the other cards slide one place along.
  function openNext(target) {
    busy.current = true;
    const firstCard = track.current.firstElementChild;
    const first = firstCard.getBoundingClientRect();
    const outer = box.current.getBoundingClientRect();
    const from = `inset(${first.top - outer.top}px ${outer.right - first.right}px ${outer.bottom - first.bottom}px ${first.left - outer.left}px round 24px)`;

    const img = opener.current.querySelector('img');
    img.src = artPath(hotList[target]);
    opener.current.style.visibility = 'visible';
    firstCard.style.opacity = '0';
    setTextOut(true);
    if (!phone.matches) {
      const step = firstCard.offsetWidth + (parseFloat(getComputedStyle(track.current).columnGap) || 0);
      track.current.style.transform = `translateX(${-step}px)`;
    }

    const opening = opener.current.animate(
      [{ clipPath: from }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }],
      { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
    // While the card grows, its photo goes from black and white (how the card looked) to its real colours.
    img.animate(
      [{ filter: 'grayscale(1) contrast(1.12) brightness(.82)' }, { filter: 'grayscale(0) contrast(1) brightness(.82)' }],
      { duration: 700, easing: 'ease-out' },
    );
    opening.onfinish = () => applyHot(target, true);
  }

  function showHot(n) {
    if (busy.current) return;
    const target = (n + hotList.length) % hotList.length;
    const first = track.current.firstElementChild.getBoundingClientRect();
    const onScreen = first.right > 0 && first.left < innerWidth;
    const isNext = target === (at + 1) % hotList.length;
    if (isNext && onScreen && !reducedMotion.matches) openNext(target);
    else applyHot(target, false);
  }

  // Each time the event changes and the new cards are drawn: put the row back at the start, without sliding.
  useLayoutEffect(() => {
    jumpTrack();
    rail.current.scrollLeft = 0;
  }, [at]);

  // After an opening: switch the photos without a fade (the card already showed this photo), then hide the copy.
  useLayoutEffect(() => {
    if (!bg.instant) return;
    void box.current.offsetWidth;
    setBg((old) => ({ ...old, instant: false }));
    opener.current.style.visibility = 'hidden';
    busy.current = false;
  }, [bg.instant]);

  // Wait 5 seconds, then show the next event. While the visitor is dragging, a mouse is over the section,
  // or someone is using it with the keyboard, it waits another round instead, so it always carries on by itself.
  useEffect(() => {
    if (reducedMotion.matches) return;
    let timer;
    function wait() {
      timer = setTimeout(() => {
        const section = box.current;
        const paused = drag.current || busy.current || (canHover && section.matches(':hover'))
          || section.matches(':focus-visible') || section.querySelector(':focus-visible');
        if (paused) wait();
        else showHot(at + 1);
      }, HOT_MS);
    }
    wait();
    return () => clearTimeout(timer);
  }, [at, timerRound]);

  // Sideways scrolling (a trackpad swipe) steps through the events. Up and down still scrolls the page.
  const showRef = useRef(showHot);
  showRef.current = showHot;
  useEffect(() => {
    let total = 0;
    let until = 0;
    function handleWheel(ev) {
      if (Math.abs(ev.deltaX) <= Math.abs(ev.deltaY)) return;
      ev.preventDefault();
      if (ev.timeStamp < until) return;
      total += ev.deltaX;
      if (Math.abs(total) < 60) return;
      showRef.current(at + Math.sign(total));
      total = 0;
      until = ev.timeStamp + 420;
    }
    const section = box.current;
    section.addEventListener('wheel', handleWheel, { passive: false }); // passive: false so it can stop the page scrolling sideways
    return () => section.removeEventListener('wheel', handleWheel);
  }, [at]);

  // Swipe with a finger or drag with the mouse: dragging left goes forward, right goes back.
  function handlePointerDown(ev) {
    dragged.current = false;
    const onPhoneRow = phone.matches && ev.target.closest('.hot-rail'); // on a phone the row of cards scrolls by itself
    if (busy.current || onPhoneRow || ev.target.closest('.hot-arrows')) { drag.current = null; return; }
    drag.current = ev.clientX;
  }
  useEffect(() => {
    function handlePointerUp(ev) {
      if (drag.current === null) return;
      const moved = ev.clientX - drag.current;
      drag.current = null;
      if (Math.abs(moved) <= 50) return;
      dragged.current = true;
      showRef.current(at + (moved < 0 ? 1 : -1));
    }
    addEventListener('pointerup', handlePointerUp);
    addEventListener('pointercancel', handlePointerUp);
    return () => {
      removeEventListener('pointerup', handlePointerUp);
      removeEventListener('pointercancel', handlePointerUp);
    };
  }, [at]);

  // A drag must not also count as a click on the card it ended on.
  function handleClickCapture(ev) {
    if (!dragged.current) return;
    ev.stopPropagation();
    ev.preventDefault();
    dragged.current = false;
  }

  // Keyboard: arrow keys, Home and End once the section has focus.
  function handleKeyDown(ev) {
    const keys = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: hotList.length - 1 };
    if (!(ev.key in keys)) return;
    ev.preventDefault();
    showHot(keys[ev.key]);
  }

  return (
    <section
      className="hot"
      id="featured"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-labelledby="featuredTitle"
      ref={box}
      onMouseLeave={() => setTimerRound(timerRound + 1)}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onKeyDown={handleKeyDown}
      onDragStart={(ev) => ev.preventDefault()}
    >
      <div className="hot-bg" aria-hidden="true">
        <img className={`hot-img${bg.on === 'a' ? ' is-on' : ''}${bg.instant ? ' no-fade' : ''}`} src={bg.a} alt="" width="1800" height="1200" />
        <img className={`hot-img${bg.on === 'b' ? ' is-on' : ''}${bg.instant ? ' no-fade' : ''}`} src={bg.b} alt="" width="1800" height="1200" />
      </div>
      <div className="hot-open" aria-hidden="true" ref={opener}><img src={artPath(hotList[0])} alt="" /></div>
      <div className="hot-wash" aria-hidden="true"></div>
      <h2 className="sr-only" id="featuredTitle">Hot right now</h2>
      <div className="wrap hot-in">
        <div className="hot-copy">
          <p className="hot-tag" aria-hidden="true">Out of the dark</p>
          <div className={textOut ? 'hot-slide is-out' : 'hot-slide'} id="hotSlide">
            {/* key={at} makes React draw fresh text for each event, so the slide-in animation plays again */}
            <Fragment key={at}>
              <p className="hot-where">{e.city}, Sri Lanka</p>
              <h3>
                {splitName(e.name).map((line, i) => (
                  <span className="hot-line" key={line}><span style={{ '--d': `${i * 70}ms` }}>{line}</span></span>
                ))}
              </h3>
              <p className="hot-note">{longDate.format(toDate(e))} at {e.venue}, {e.city}. {note} From {money(e.price)}.</p>
            </Fragment>
          </div>
        </div>
        <div className="hot-side">
          <div className="hot-rail" id="hotRail" ref={rail}>
            <div className="hot-track" id="hotTrack" ref={track}>
              {order.map((pos, i) => {
                const c = hotList[pos];
                // After an opening only the card that joined the end fades in; otherwise they all do.
                const isNew = !fromOpen || i === order.length - 1;
                return (
                  <button className={isNew ? 'hot-card is-new' : 'hot-card'} type="button" data-pos={pos} aria-label={`Show ${c.name}`} key={`${at}-${pos}`} onClick={() => showHot(pos)}>
                    <img src={artPath(c)} alt="" draggable="false" width="600" height="840" loading="lazy" />
                    <span className="hot-card-body"><small>{c.city}</small><strong>{c.name}</strong></span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="hot-arrows">
            <button className="icon-btn" id="hotPrev" type="button" aria-label="Previous event" onClick={() => showHot(at - 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button className="icon-btn" id="hotNext" type="button" aria-label="Next event" onClick={() => showHot(at + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
