// PART 1 (Menula De Pinto) · POP-UP WINDOW for Contact, Policies, Privacy and FAQ.
// Any button on the site with data-info="..." opens it, the same way the old shared.js did.
import { useEffect, useRef, useState } from 'react';

// What each pop-up says. A list means one paragraph per item.
const infoBodies = {
  About: 'Void connects fans with live experiences across Sri Lanka.',
  Contact: 'Contact the organizer at events.intothevoid@gmail.com. Support hours: Monday to Friday, 09:00 to 17:00, Asia/Colombo.',
  Policies: [
    'Terms: valid ID is required for age-restricted events. Tickets admit the named guest or party. A booking is confirmed after full payment. This prototype does not process real payments.',
    'Refunds: request one from My Tickets. The organizer reviews eligibility. If a split-pay reservation expires unpaid, paid shares are returned and inventory is released.',
  ],
  'Privacy Notice': [
    'What we collect: if you join the list or pre-register, we store your email address. If you book, we store your name, phone number and order details. We never store card numbers.',
    'Why: to send event updates you asked for, issue your tickets, and contact you about a booking. We do not sell your data or share it with advertisers.',
    'Your choices: every email has an unsubscribe link, and you can ask us to see or delete your data at events.intothevoid@gmail.com. This is a prototype, and in this demo nothing you enter leaves your browser.',
  ],
  FAQ: 'Where is my ticket? Open My Tickets. Can I split payment? Yes, each friend receives their own link. What if someone does not pay? The 48-hour reservation expires. Can I explore the venue? Use the venue preview.',
};

export default function InfoModal() {
  const dialog = useRef(null); // the <dialog> element
  const [topic, setTopic] = useState(''); // which pop-up is showing

  // Listen for clicks on any data-info button, anywhere on the page.
  useEffect(() => {
    function handleClick(e) {
      const button = e.target.closest('[data-info]');
      if (!button) return;
      setTopic(button.dataset.info);
      if (!dialog.current.open) dialog.current.showModal();
      document.documentElement.style.overflow = 'hidden'; // stop the page scrolling behind the pop-up
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  function close() {
    dialog.current.close();
    document.documentElement.style.overflow = '';
  }

  // Clicking the dark area outside the box closes it too.
  function handleBackdropClick(e) {
    if (e.target === dialog.current) close();
  }

  // Escape also closes the dialog; let the page scroll again (unless another pop-up opened meanwhile).
  function handleClose() {
    if (!dialog.current.open) document.documentElement.style.overflow = '';
  }

  const body = infoBodies[topic] || '';
  const paragraphs = Array.isArray(body) ? body : [body];

  return (
    <dialog className="sheet" id="modal" aria-labelledby="modalTitle" ref={dialog} onClick={handleBackdropClick} onClose={handleClose}>
      <button className="icon-btn sheet-close" type="button" data-action="close-modal" aria-label="Close" onClick={close}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div className="sheet-body">
        <h2 id="modalTitle">{topic}</h2>
        <div id="modalBody">
          {topic && paragraphs.map((text) => <p className="muted-p" key={text}>{text}</p>)}
        </div>
        <div className="modal-actions" id="modalActions"></div>
      </div>
    </dialog>
  );
}
