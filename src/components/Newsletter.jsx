// PART 5 (Ravini Nethra) · WAITLIST SIGN-UP. The email form.
// Pressing "Count Me In" swaps the form for a thank-you line. Nothing is sent anywhere.
import { useState } from 'react';

export default function Newsletter() {
  const [done, setDone] = useState(false); // has the form been sent?

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section className="newsletter" id="join" aria-labelledby="newsTitle" data-cursor-light>
      <div className="stars stars-soft" aria-hidden="true"></div>
      <div className="wrap newsletter-in">
        <div>
          <svg className="news-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.9 8.2 15.8 11.1 24 12 15.8 12.9 12.9 15.8 12 24 11.1 15.8 8.2 12.9 0 12 8.2 11.1 11.1 8.2 12 0Z" /></svg>
          <h2 id="newsTitle">The night is <em>waiting.</em></h2>
          <p>A little less scrolling. A lot more going out. The best nights, straight to your inbox.</p>
        </div>
        <form className="news-form" data-form="newsletter" onSubmit={handleSubmit}>
          {done ? (
            <p className="done-line">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              You’re subscribed in this demo. See you out there.
            </p>
          ) : (
            <>
              <label className="field">Email address
                <input className="control" name="email" type="email" placeholder="Your email address" autoComplete="email" spellCheck="false" required />
              </label>
              <button className="btn btn-primary" type="submit" data-magnetic>Count Me In</button>
              {/* data-info opens the Privacy Notice pop-up (see InfoModal.jsx) */}
              <p className="news-privacy">By signing up you agree to our <button type="button" data-info="Privacy Notice">Privacy Notice</button>.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
