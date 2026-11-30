// PART 2 (Ranuga Fernando) · THE 3D VENUE VIEW. A picture of the venue map.
// The Fly / Walk / Orbit buttons move the picture: Walk zooms in, Orbit turns it slowly (the CSS reads data-mode).
import { useState } from 'react';

// The three camera modes, in the order the buttons appear.
const modes = ['fly', 'walk', 'orbit'];

// The line of text shown under the buttons for each mode.
const venueText = {
  fly: 'Fly mode gives you the whole venue from above.',
  walk: 'Walk mode puts you on the floor, at eye level.',
  orbit: 'Orbit mode turns the venue slowly so you see every side.',
};

export default function VenueView() {
  const [mode, setMode] = useState('fly'); // which button is picked

  return (
    <section className="venue" id="venue" aria-labelledby="venueTitle">
      <div className="wrap venue-in">
        <div className="venue-scene" id="venueScene" data-mode={mode}>
          <img className="venue-img" id="venueImg" src="/assets/images/venue.png" alt="Venue map seen from above: the main stage at the back, the VIP deck on the right and the entry gate at the front." width="1120" height="1176" />
        </div>
        <div className="venue-copy">
          <p className="eyebrow"><b>01</b> / The 3D venue view</p>
          <h2 id="venueTitle">Reach into the room <em>before you're in it.</em></h2>
          <p className="venue-sub">Every stage, bar and VIP deck, mapped in 3D. Know where you'll stand before the gates open.</p>
          {/* --at tells the CSS where to slide the white pill (0, 1 or 2) */}
          <div className="toggle" id="venueToggle" role="group" aria-label="Camera mode" style={{ '--at': modes.indexOf(mode) }}>
            <span className="toggle-thumb" aria-hidden="true"></span>
            <button type="button" data-mode="fly" aria-pressed={mode === 'fly'} onClick={() => setMode('fly')}>Fly</button>
            <button type="button" data-mode="walk" aria-pressed={mode === 'walk'} onClick={() => setMode('walk')}>Walk</button>
            <button type="button" data-mode="orbit" aria-pressed={mode === 'orbit'} onClick={() => setMode('orbit')}>Orbit</button>
          </div>
          <p className="venue-mode" id="venueMode" aria-live="polite">{venueText[mode]}</p>
        </div>
      </div>
    </section>
  );
}
