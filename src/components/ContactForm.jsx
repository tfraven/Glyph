import { useEffect, useId, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

const INITIAL_VALUES = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
  website: '', // honeypot
};

export function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: 'success' | 'handoff' | 'error', text: string, mailtoUrl?: string }
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState('');

  const formRef = useRef(null);
  const announceTimerRef = useRef(null);
  const announcedFieldsRef = useRef(new WeakSet());
  const flaggedFieldsRef = useRef(new WeakSet());
  const lastAnnouncedFieldRef = useRef(null);
  const dirtyStateRef = useRef(new WeakMap());

  const headingId = useId();
  const nameId = useId();
  const nameHintId = useId();
  const nameErrId = useId();
  const emailId = useId();
  const emailHintId = useId();
  const emailErrId = useId();
  const topicId = useId();
  const messageId = useId();
  const messageHintId = useId();
  const messageErrId = useId();

  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
        ? CSS.supports('selector(:user-invalid)')
        : false;

    const controls = form.querySelectorAll('input:not([type="hidden"]), select, textarea');
    controls.forEach((el) => {
      if (!el.hasAttribute('aria-invalid')) {
        el.setAttribute('aria-invalid', 'false');
      }
    });

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) {
        el.setAttribute('aria-describedby', ids.join(' '));
      } else {
        el.removeAttribute('aria-describedby');
      }
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.replace('*', '').trim();
      const errorText = errorEl.textContent.replace(/\s+/g, ' ').trim();
      clearTimeout(announceTimerRef.current);
      setLiveErrorAnnouncement('');
      lastAnnouncedFieldRef.current = el;
      announceTimerRef.current = setTimeout(() => {
        setLiveErrorAnnouncement(labelText ? `${labelText}: ${errorText}` : errorText);
      }, 500);
    };

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea') || el.tabIndex === -1) return;

      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (isInvalid) {
        if (announce && !announcedFieldsRef.current.has(el)) {
          announceError(el);
          announcedFieldsRef.current.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flaggedFieldsRef.current.add(el);
      } else if (flaggedFieldsRef.current.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flaggedFieldsRef.current.delete(el);
        announcedFieldsRef.current.delete(el);
        if (lastAnnouncedFieldRef.current === el) {
          clearTimeout(announceTimerRef.current);
          setLiveErrorAnnouncement('');
        }
      }
    };

    const updateFallbackState = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    };

    const handleBlur = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const state = dirtyStateRef.current.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyStateRef.current.set(el, state);
        if (state.hasInteracted) updateFallbackState(el);
      }
      syncAria(el, true);
    };

    const handleInput = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const state = dirtyStateRef.current.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyStateRef.current.set(el, state);
        if (state.hasBlurred) updateFallbackState(el);
      }
      if (el.hasAttribute('aria-invalid')) {
        syncAria(el, false);
      }
    };

    const handleChange = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const state = dirtyStateRef.current.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyStateRef.current.set(el, state);
        if (state.hasBlurred) updateFallbackState(el);
      }
      syncAria(el, true);
    };

    const handleInvalid = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        dirtyStateRef.current.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallbackState(el);
      }
      announcedFieldsRef.current.add(el);
      syncAria(el, false);
    };

    form.addEventListener('blur', handleBlur, true);
    form.addEventListener('input', handleInput);
    form.addEventListener('change', handleChange, true);
    form.addEventListener('invalid', handleInvalid, true);

    return () => {
      clearTimeout(announceTimerRef.current);
      form.removeEventListener('blur', handleBlur, true);
      form.removeEventListener('input', handleInput);
      form.removeEventListener('change', handleChange, true);
      form.removeEventListener('invalid', handleInvalid, true);
    };
  }, []);

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (submitState) setSubmitState(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    // Honeypot check: silently acknowledge without hitting endpoint
    if (values.website.trim()) {
      setSubmitState({
        type: 'success',
        text: 'Message received. Thank you for reaching out.',
      });
      setValues(INITIAL_VALUES);
      return;
    }

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    setSubmitting(true);
    setSubmitState(null);

    const endpoint = SITE_CONFIG.brand.contactEndpoint?.trim();
    const subject = `[${SITE_CONFIG.brand.name}] ${values.topic} from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\nFrom: ${values.name.trim()} (${values.email.trim()})`;
    const mailtoUrl = `mailto:${SITE_CONFIG.brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            topic: values.topic,
            message: values.message.trim(),
          }),
        });
        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }
        setSubmitState({
          type: 'success',
          text: `Thanks, ${values.name.trim()}. Your message has been sent.`,
        });
        setValues(INITIAL_VALUES);
        form.reset();
      } else {
        setSubmitState({
          type: 'handoff',
          text: `Your message is validated and ready to send to ${SITE_CONFIG.brand.email}.`,
          mailtoUrl,
        });
      }
    } catch {
      setSubmitState({
        type: 'error',
        text: 'Could not reach the submission endpoint right now. You can send directly via email below.',
        mailtoUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-card">
      <div className="contact-card-header">
        <h2 id={headingId} className="section-title">
          Send a Message
        </h2>
        <p className="section-subtitle">
          Questions about an app, bug reports, AdMob/partnership inquiries, or collaboration.
        </p>
      </div>

      <form
        ref={formRef}
        method="POST"
        action={`mailto:${SITE_CONFIG.brand.email}`}
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby={headingId}
        className="contact-form"
      >
        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="hp-website">Website</label>
          <input
            id="hp-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleFieldChange('website')}
          />
        </div>

        <div className="form-field">
          <label htmlFor={nameId}>
            Full name <span aria-hidden="true" className="required-mark">*</span>
          </label>
          <span id={nameHintId} className="field-hint">
            Enter your name or studio name (at least 2 characters).
          </span>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            enterKeyHint="next"
            aria-describedby={nameHintId}
            data-error={nameErrId}
            value={values.name}
            onChange={handleFieldChange('name')}
          />
          <div id={nameErrId} className="error-msg">
            Please enter your name (at least 2 characters).
          </div>
        </div>

        <div className="form-field">
          <label htmlFor={emailId}>
            Email address <span aria-hidden="true" className="required-mark">*</span>
          </label>
          <span id={emailHintId} className="field-hint">
            Format: you@example.com
          </span>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby={emailHintId}
            data-error={emailErrId}
            value={values.email}
            onChange={handleFieldChange('email')}
          />
          <div id={emailErrId} className="error-msg">
            Enter an email address in the format you@example.com.
          </div>
        </div>

        <div className="form-field">
          <label htmlFor={topicId}>Topic</label>
          <select
            id={topicId}
            name="topic"
            value={values.topic}
            onChange={handleFieldChange('topic')}
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="App Support & Bug Report">App Support &amp; Bug Report</option>
            <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
            <option value="Collaboration">Collaboration</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor={messageId}>
            Message <span aria-hidden="true" className="required-mark">*</span>
          </label>
          <span id={messageHintId} className="field-hint">
            Include the app name or relevant details (at least 10 characters).
          </span>
          <textarea
            id={messageId}
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={2000}
            enterKeyHint="done"
            aria-describedby={messageHintId}
            data-error={messageErrId}
            value={values.message}
            onChange={handleFieldChange('message')}
          />
          <div id={messageErrId} className="error-msg">
            Please enter a message with at least 10 characters.
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
        </div>

        {submitState && (
          <div
            role="status"
            aria-live="polite"
            className={`form-status is-${submitState.type}`}
          >
            <p>{submitState.text}</p>
            {submitState.mailtoUrl && (
              <a href={submitState.mailtoUrl} className="status-action-link">
                Open in your email client
              </a>
            )}
          </div>
        )}
      </form>

      <div className="visually-hidden" aria-live="polite">
        {liveErrorAnnouncement}
      </div>
    </div>
  );
}
