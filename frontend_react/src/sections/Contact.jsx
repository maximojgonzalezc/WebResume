import React, { useRef, useState } from 'react';
import { Download, Github, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl, CONTACT_INFO, getCvUrl } from '../data/content';

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ contact, lang, minSubmitDelayMs = 1500 }) {
  const mountedAtRef = useRef(Date.now());
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    'bot-field': '',
  });
  // Store error keys (not translated strings) so switching language updates visible errors immediately
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitErrorKey, setSubmitErrorKey] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const whatsappUrl = buildWhatsAppUrl(lang);
  const mailtoUrl = buildMailtoUrl(lang);
  const cvUrl = getCvUrl(lang);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitErrorKey) {
      setSubmitErrorKey('');
    }
  };

  const validate = () => {
    const errors = {};
    if (formState.name.trim().length < 2) {
      errors.name = 'name';
    }
    if (!EMAIL_RE.test(formState.email.trim())) {
      errors.email = 'email';
    }
    if (formState.message.trim().length < 10) {
      errors.message = 'message';
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitErrorKey('');

    // Silent honeypot trap for bots
    if (formState['bot-field'].trim().length > 0) {
      setStatus('success');
      setFormState({ name: '', email: '', message: '', 'bot-field': '' });
      return;
    }

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (minSubmitDelayMs > 0 && Date.now() - mountedAtRef.current < minSubmitDelayMs) {
      setSubmitErrorKey('tooFast');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'contact',
          'bot-field': '',
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: formState.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
      setFormState({ name: '', email: '', message: '', 'bot-field': '' });
      setFieldErrors({});
    } catch {
      setStatus('idle');
      setSubmitErrorKey('network');
    }
  };

  return (
    <section id="contato" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="badge">{contact.badge}</span>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card contact-card--whatsapp">
              <div className="contact-card__icon">
                <MessageCircle size={22} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-card__label">{contact.whatsappCardTitle}</p>
                <p className="contact-card__value">{CONTACT_INFO.whatsappDisplay}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp"
                >
                  {contact.whatsappAction}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <Mail size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-card__label">{contact.emailCardTitle}</p>
                <p className="contact-card__value">
                  <a href={mailtoUrl}>{CONTACT_INFO.email}</a>
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <Github size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-card__label">{contact.githubCardTitle}</p>
                <p className="contact-card__value">
                  <a
                    href={CONTACT_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/maximojgonzalezc
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <Download size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-card__label">{contact.cvCardTitle}</p>
                <a href={cvUrl} download className="btn btn--secondary">
                  <Download size={16} aria-hidden="true" />
                  {contact.cvAction}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <MapPin size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="contact-card__label">{contact.locationTitle}</p>
                <p className="contact-card__value">{contact.locationText}</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>{contact.formTitle}</h3>

            {status === 'success' ? (
              <div className="form-success" role="status" aria-live="polite">
                <h4>{contact.successTitle}</h4>
                <p>{contact.successBody}</p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => {
                    mountedAtRef.current = Date.now();
                    setStatus('idle');
                  }}
                >
                  {contact.sendAnother}
                </button>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                action="/__forms.html"
                onSubmit={handleSubmit}
                noValidate
              >
                <input type="hidden" name="form-name" value="contact" />

                <p className="sr-only">
                  <label htmlFor="bot-field">
                    {contact.labels.honeypot}
                    <input
                      id="bot-field"
                      name="bot-field"
                      value={formState['bot-field']}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </p>

                {submitErrorKey && (
                  <div className="form-alert form-alert--error" role="alert">
                    {contact.errors[submitErrorKey]}
                  </div>
                )}

                <div className="form-field">
                  <label htmlFor="contact-name">{contact.labels.name}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={contact.placeholders.name}
                    value={formState.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="form-error" role="alert">
                      {contact.errors[fieldErrors.name]}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">{contact.labels.email}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={contact.placeholders.email}
                    value={formState.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="form-error" role="alert">
                      {contact.errors[fieldErrors.email]}
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">{contact.labels.message}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder={contact.placeholders.message}
                    value={formState.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="form-error" role="alert">
                      {contact.errors[fieldErrors.message]}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? contact.submitLoading : contact.submitIdle}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
