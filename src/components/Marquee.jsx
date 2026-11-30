// PART 3 (Limuthu Liyanage) · MARQUEE STRIP. Every genre and city from the events list, scrolling past.
// Decorative, so screen readers skip it.
import { Fragment } from 'react';
import events from '../data/events.js';

// Every genre and city, once each.
const words = [...new Set(events.flatMap((e) => [e.genre, e.city]))];

// One group of words. The words take turns: solid, dim and spaced out (em), outlined (b.out).
function Group() {
  return (
    <span>
      {words.map((word, i) => (
        <Fragment key={word}>
          {i % 3 === 0 && word}
          {i % 3 === 1 && <em>{word}</em>}
          {i % 3 === 2 && <b className="out">{word}</b>}
          <i>✦</i>
        </Fragment>
      ))}
    </span>
  );
}

export default function Marquee({ id }) {
  return (
    <div className="marquee" aria-hidden="true">
      {/* The group is written four times so the loop has no gap. */}
      <div className="marquee-track" id={id}>
        <Group />
        <Group />
        <Group />
        <Group />
      </div>
    </div>
  );
}
