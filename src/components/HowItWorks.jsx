// PART 5 (Ravini Nethra) · HOW IT WORKS. Three numbered rows, one per key feature.
export default function HowItWorks() {
  return (
    <section className="product" id="product" aria-labelledby="productTitle">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow"><b>04</b> / How it works</p>
            <h2 id="productTitle">Built around three <em>things</em></h2>
          </div>
        </div>
        <ol className="steps">
          <li className="step">
            <span className="step-num" aria-hidden="true">01</span>
            <h3>See it before you're there</h3>
            <p>A 3D preview of every stage and seat, so you know the room before you walk in. No other platform here shows you that.</p>
          </li>
          <li className="step">
            <span className="step-num" aria-hidden="true">02</span>
            <h3>Book without the back-and-forth</h3>
            <p>Full line-up, tiers and gate times on one page, with a checkout that takes seconds.</p>
          </li>
          <li className="step">
            <span className="step-num" aria-hidden="true">03</span>
            <h3>Every ticket, one place</h3>
            <p>QR passes, transfers and refunds live in My Tickets. No digging through your inbox at the gate.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
