export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-brand">
          <strong translate="no">Void</strong>
          <p>© 2027 Void · CS-24</p>
          <p>All rights reserved.</p>
        </div>
        <div className="footer-cols">
          <nav aria-label="Explore">
            <strong>Explore</strong>
            <a href="/events.html">Events</a>
            <a href="/venues.html">Venues</a>
            <a href="/#venue">3D Venue View</a>
          </nav>
          <nav aria-label="Company">
            <strong>Company</strong>
            <a href="/#why">Why Void</a>
            <a href="/#product">How it works</a>
            <a href="/#team">Our Team</a>
          </nav>
          <nav aria-label="Help">
            <strong>Help</strong>
            <button type="button" data-info="Contact">Contact</button>
            <button type="button" data-info="FAQ">FAQ</button>
            <a href="https://www.instagram.com/events.bythevoid/" target="_blank" rel="noopener">Instagram</a>
          </nav>
          <nav aria-label="Legal">
            <strong>Legal</strong>
            <button type="button" data-info="Privacy Notice">Privacy</button>
            <button type="button" data-info="Policies">Terms</button>
            <details className="credits"><summary>Photo credits</summary><p>Photo credits</p></details>
          </nav>
        </div>
      </div>
      <p className="footer-word"><img src="/assets/images/the-void.png" alt="" width="1916" height="164" loading="lazy" /></p>
    </footer>
  );
}
