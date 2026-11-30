// PART 5 (Ravini Nethra) · WHY VOID. The problem and our solution, as two cards.
export default function Why() {
  return (
    <section className="why" id="why" aria-labelledby="whyTitle">
      <svg className="why-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.9 8.2 15.8 11.1 24 12 15.8 12.9 12.9 15.8 12 24 11.1 15.8 8.2 12.9 0 12 8.2 11.1 11.1 8.2 12 0Z" /></svg>
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow"><b>03</b> / Why Void</p>
            <h2 id="whyTitle">Nightlife here deserves better than <em>a screenshot</em></h2>
          </div>
        </div>
        <div className="why-grid">
          <article className="why-card">
            <p className="why-tag">The problem</p>
            <p className="why-text">Events get announced across scattered Instagram posts, WhatsApp groups and ticket counters. There's no single place to see what's on, check if a show is still running, or know what the venue actually looks like before you commit.</p>
          </article>
          <article className="why-card why-card-accent">
            <p className="why-tag">What Void does</p>
            <p className="why-text">Void puts every event, venue and ticket in one place, with a real 3D look at the room before you go, and a checkout built for one hand on a phone, not a trip to a kiosk.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
