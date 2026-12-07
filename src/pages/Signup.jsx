// ===== PART 3 (Limuthu Liyanage) · SIGN-UP PAGE (signup.html). Checks the form and shows a "You're in" message.
// This is a prototype, so nothing is sent anywhere and no password is saved. =====
import { useEffect, useState } from 'react';

// Check every box. Returns the message for each box ('' means it is fine).
function checkForm() {
  const value = (id) => document.getElementById(id).value;
  const name = value('suName').trim();
  const email = value('suEmail').trim();
  const password = value('suPassword');
  const again = value('suPassword2');
  return {
    suName: name.length >= 2 ? '' : 'Please enter your name.',
    suEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.',
    suPassword: password.length >= 8 ? '' : 'Use at least 8 characters.',
    suPassword2: again && again === password ? '' : 'The two passwords do not match.',
    suTerms: document.getElementById('suTerms').checked ? '' : 'Please agree to the Privacy Notice.',
  };
}

export default function Signup() {
  const [errors, setErrors] = useState(null); // null until the first time Create Account is pressed
  const [showPassword, setShowPassword] = useState({ suPassword: false, suPassword2: false });
  const [firstName, setFirstName] = useState(''); // filled in once the account is "made"

  useEffect(() => {
    document.title = 'Sign up · Void';
  }, []);

  const hasErrors = errors && Object.values(errors).some((message) => message);

  // On submit: check the form, then swap it for a thank-you message.
  function handleSubmit(e) {
    e.preventDefault();
    const found = checkForm();
    setErrors(found);
    const firstBad = Object.keys(found).find((id) => found[id]);
    if (firstBad) {
      document.getElementById(firstBad).focus();
      return;
    }
    setFirstName(document.getElementById('suName').value.trim().split(' ')[0]);
  }

  // Once someone has tried to submit, re-check each box as they fix it.
  function handleInput() {
    if (hasErrors) setErrors(checkForm());
  }

  // aria-invalid is only added after the first check, like before.
  const invalid = (id) => (errors ? String(Boolean(errors[id])) : undefined);
  const message = (id) => (errors ? errors[id] : '');

  // Show or hide a password when its button is pressed.
  function togglePassword(id) {
    setShowPassword({ ...showPassword, [id]: !showPassword[id] });
  }

  function passwordButton(id) {
    return (
      <button type="button" data-show={id} aria-pressed={showPassword[id]} aria-label="Show password" onClick={() => togglePassword(id)}>
        {showPassword[id] ? 'Hide' : 'Show'}
      </button>
    );
  }

  return (
    <section className="signup" aria-labelledby="signupTitle">
      <div className="signup-art" aria-hidden="true">
        <div className="stars"></div>
        <img src="/assets/photos/void-portal.webp" alt="" width="540" height="540" />
        <p>Great nights.<br /><em>Better together.</em></p>
      </div>

      <div className="signup-panel" id="signupPanel">
        {firstName ? (
          <div className="signup-done" role="status">
            <svg className="news-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0C12.9 8.2 15.8 11.1 24 12 15.8 12.9 12.9 15.8 12 24 11.1 15.8 8.2 12.9 0 12 8.2 11.1 11.1 8.2 12 0Z" /></svg>
            <h2>You're in, {firstName}.</h2>
            <p>We'll email you when tickets open. This is a prototype, so nothing was sent.</p>
            <a className="btn btn-primary" href="/#events">Browse events</a>
          </div>
        ) : (
          <>
            <p className="eyebrow">Join Void</p>
            <h1 id="signupTitle">Create your <em>account</em></h1>
            <p className="signup-sub">Be first to hear when tickets open, and keep every pass in one place.</p>

            <form className="signup-form" id="signupForm" noValidate onSubmit={handleSubmit} onInput={handleInput}>
              <label className="field" htmlFor="suName">Full name
                <input className="control" id="suName" name="name" type="text" autoComplete="name" aria-describedby="suNameError" aria-invalid={invalid('suName')} />
              </label>
              <p className="field-error" id="suNameError" aria-live="polite">{message('suName')}</p>

              <label className="field" htmlFor="suEmail">Email address
                <input className="control" id="suEmail" name="email" type="email" autoComplete="email" spellCheck="false" aria-describedby="suEmailError" aria-invalid={invalid('suEmail')} />
              </label>
              <p className="field-error" id="suEmailError" aria-live="polite">{message('suEmail')}</p>

              <label className="field" htmlFor="suPassword">Password
                <span className="password">
                  <input className="control" id="suPassword" name="password" type={showPassword.suPassword ? 'text' : 'password'} autoComplete="new-password" aria-describedby="suPasswordError" aria-invalid={invalid('suPassword')} />
                  {passwordButton('suPassword')}
                </span>
              </label>
              <p className="field-error" id="suPasswordError" aria-live="polite">{message('suPassword')}</p>

              <label className="field" htmlFor="suPassword2">Confirm password
                <span className="password">
                  <input className="control" id="suPassword2" name="password2" type={showPassword.suPassword2 ? 'text' : 'password'} autoComplete="new-password" aria-describedby="suPassword2Error" aria-invalid={invalid('suPassword2')} />
                  {passwordButton('suPassword2')}
                </span>
              </label>
              <p className="field-error" id="suPassword2Error" aria-live="polite">{message('suPassword2')}</p>

              <label className="field" htmlFor="suCity">Your city
                <select className="control" id="suCity" name="city">
                  <option>Colombo</option><option>Kandy</option><option>Galle</option><option>Mirissa</option><option>Somewhere else</option>
                </select>
              </label>

              <fieldset className="signup-likes">
                <legend>What are you into?</legend>
                <label><input type="checkbox" name="genre" value="Electronic" /> Electronic</label>
                <label><input type="checkbox" name="genre" value="Live music" /> Live music</label>
                <label><input type="checkbox" name="genre" value="Jazz" /> Jazz</label>
              </fieldset>

              <label className="check" htmlFor="suTerms"><input type="checkbox" id="suTerms" aria-describedby="suTermsError" aria-invalid={invalid('suTerms')} /><span>I agree to the <button type="button" data-info="Privacy Notice">Privacy Notice</button>.</span></label>
              <p className="field-error" id="suTermsError" aria-live="polite">{message('suTerms')}</p>

              <button className="btn btn-primary btn-wide btn-lg" type="submit">Create Account</button>
              <p className="signup-note">Prototype only: nothing you type leaves your browser.</p>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
