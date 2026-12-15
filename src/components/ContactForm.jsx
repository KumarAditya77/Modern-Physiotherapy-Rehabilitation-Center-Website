import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { servicesData } from '../data/services';
import { siteInfo } from '../data/siteInfo';
import './ContactForm.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  preferredDate: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name, value, todayIso) {
  const trimmed = value.trim();

  if (name === 'fullName') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
  }

  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
  }

  if (name === 'phone') {
    if (!trimmed) return 'Please enter your phone number.';
    const digitsOnly = trimmed.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(trimmed) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return 'Please enter a valid phone number (7 to 15 digits).';
    }
  }

  if (name === 'preferredDate' && trimmed) {
    if (trimmed < todayIso) {
      return 'Please choose today or a future date.';
    }
  }

  if (name === 'message') {
    if (!trimmed) return 'Please include a short message or enquiry details.';
    if (trimmed.length < 10) return 'Please enter at least 10 characters so we understand your enquiry.';
  }

  return '';
}

export default function ContactForm({ initialService = '' }) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    service: initialService || '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name] || submitAttempted) {
      const errorMsg = validateField(name, value, todayIso);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value, todayIso);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const nextErrors = {
      fullName: validateField('fullName', values.fullName, todayIso),
      email: validateField('email', values.email, todayIso),
      phone: validateField('phone', values.phone, todayIso),
      preferredDate: validateField('preferredDate', values.preferredDate, todayIso),
      message: validateField('message', values.message, todayIso),
    };

    setErrors(nextErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      preferredDate: true,
      message: true,
    });

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        service: values.service || 'General Physiotherapy Consultation',
        preferredDate: values.preferredDate || 'Flexible / Not specified',
        message: values.message.trim(),
      });
    }, 550);
  };

  const handleReset = () => {
    setValues({ ...INITIAL_VALUES, service: initialService || '' });
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setSubmittedData(null);
  };

  const hasVisibleErrors = submitAttempted && Object.values(errors).some(Boolean);

  const buildMailtoLink = (data) => {
    const subject = `Appointment Enquiry - ${data.service}`;
    const body = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Preferred Date: ${data.preferredDate}`,
      '',
      `Message: ${data.message}`,
    ].join('\n');

    return `${siteInfo.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      body
    )}`;
  };

  return (
    <div id="appointment-form" className="card contact-form-card">
      <div className="contact-form__header">
        <h2 className="contact-form__title">Send an Enquiry or Request an Appointment</h2>
        <p className="contact-form__subtitle">
          Fill in your details below and our care coordinator will get back to you.
        </p>
      </div>

      {submittedData ? (
        <div className="contact-form__success" role="status" aria-live="polite">
          <div className="contact-form__success-head">
            <CheckCircle2 size={24} aria-hidden="true" />
            <h3 className="contact-form__success-title">Appointment Enquiry Received</h3>
          </div>

          <p className="contact-form__success-text">
            Thank you, {submittedData.fullName}. Your enquiry details have been validated and saved
            below. You can also send this summary directly via your email client or submit another
            request.
          </p>

          <div className="contact-form__summary">
            <div>
              <strong>Full Name:</strong> {submittedData.fullName}
            </div>
            <div>
              <strong>Email:</strong> {submittedData.email}
            </div>
            <div>
              <strong>Phone:</strong> {submittedData.phone}
            </div>
            <div>
              <strong>Service:</strong> {submittedData.service}
            </div>
            <div>
              <strong>Preferred Date:</strong> {submittedData.preferredDate}
            </div>
            <div>
              <strong>Message:</strong> {submittedData.message}
            </div>
          </div>

          <div className="contact-form__success-actions">
            <a href={buildMailtoLink(submittedData)} className="btn btn--primary btn--sm">
              <Mail size={16} aria-hidden="true" />
              Open Email Draft
            </a>
            <button type="button" className="btn btn--secondary btn--sm" onClick={handleReset}>
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {hasVisibleErrors && (
            <div className="contact-form__alert-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>Please review and fix the highlighted fields before submitting.</span>
            </div>
          )}

          <div className="contact-form__grid">
            <div className="contact-form__field">
              <label htmlFor="fullName" className="contact-form__label">
                Full Name<span className="contact-form__required">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className={`contact-form__input ${errors.fullName ? 'contact-form__input--error' : ''}`}
                required
              />
              {errors.fullName && (
                <span id="fullName-error" className="contact-form__error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="contact-form__field">
              <label htmlFor="email" className="contact-form__label">
                Email Address<span className="contact-form__required">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`contact-form__input ${errors.email ? 'contact-form__input--error' : ''}`}
                required
              />
              {errors.email && (
                <span id="email-error" className="contact-form__error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.email}
                </span>
              )}
            </div>

            <div className="contact-form__field">
              <label htmlFor="phone" className="contact-form__label">
                Phone Number<span className="contact-form__required">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={`contact-form__input ${errors.phone ? 'contact-form__input--error' : ''}`}
                required
              />
              {errors.phone && (
                <span id="phone-error" className="contact-form__error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="contact-form__field">
              <label htmlFor="service" className="contact-form__label">
                Treatment or Service Interested In
              </label>
              <select
                id="service"
                name="service"
                value={values.service}
                onChange={handleChange}
                className="contact-form__select"
              >
                <option value="">General Physiotherapy Assessment</option>
                {servicesData.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field contact-form__field--full">
              <label htmlFor="preferredDate" className="contact-form__label">
                Preferred Appointment Date (Optional)
              </label>
              <input
                id="preferredDate"
                name="preferredDate"
                type="date"
                min={todayIso}
                value={values.preferredDate}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                className={`contact-form__input ${
                  errors.preferredDate ? 'contact-form__input--error' : ''
                }`}
              />
              {errors.preferredDate && (
                <span id="preferredDate-error" className="contact-form__error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.preferredDate}
                </span>
              )}
            </div>

            <div className="contact-form__field contact-form__field--full">
              <label htmlFor="message" className="contact-form__label">
                Message<span className="contact-form__required">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Briefly describe your goals, area of discomfort, or preferred appointment time..."
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`contact-form__textarea ${
                  errors.message ? 'contact-form__textarea--error' : ''
                }`}
                required
              />
              {errors.message && (
                <span id="message-error" className="contact-form__error" role="alert">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.message}
                </span>
              )}
            </div>
          </div>

          <div className="contact-form__actions">
            <button
              type="submit"
              className="btn btn--primary contact-form__submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="contact-form__spinner" aria-hidden="true" />
                  Validating Enquiry...
                </>
              ) : (
                <>
                  <Send size={17} aria-hidden="true" />
                  Submit Enquiry
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
