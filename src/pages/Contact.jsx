import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { siteInfo } from '../data/siteInfo';
import './Contact.css';

const SOCIAL_ICONS = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  useEffect(() => {
    document.title = 'Contact Us | PhysioCare Rehabilitation Center';
  }, []);

  return (
    <>
      <section className="contact-hero">
        <div className="container contact-hero__inner">
          <span className="eyebrow">Get in Touch</span>
          <h1 className="contact-hero__title">We&apos;re Here to Help You Move Better.</h1>
          <p className="contact-hero__lead">
            Have questions about physiotherapy, post-surgical rehabilitation, or scheduling your
            first assessment? Send us a message or reach out using the clinic details below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-info-grid">
            <article className="card contact-info-card">
              <span className="contact-info-card__icon">
                <MapPin size={21} aria-hidden="true" />
              </span>
              <h2 className="contact-info-card__title">Center Address</h2>
              <p className="contact-info-card__value">{siteInfo.address}</p>
            </article>

            <article className="card contact-info-card">
              <span className="contact-info-card__icon">
                <Phone size={21} aria-hidden="true" />
              </span>
              <h2 className="contact-info-card__title">Phone Number</h2>
              <p className="contact-info-card__value">
                <a href={siteInfo.phoneHref} className="contact-info-card__link">
                  {siteInfo.phone}
                </a>
                <br />
                <span>Mon–Sat during clinic hours</span>
              </p>
            </article>

            <article className="card contact-info-card">
              <span className="contact-info-card__icon">
                <Mail size={21} aria-hidden="true" />
              </span>
              <h2 className="contact-info-card__title">Email Address</h2>
              <p className="contact-info-card__value">
                <a href={siteInfo.emailHref} className="contact-info-card__link">
                  {siteInfo.email}
                </a>
                <br />
                <span>We reply within one business day</span>
              </p>
            </article>

            <article className="card contact-info-card">
              <span className="contact-info-card__icon">
                <Clock size={21} aria-hidden="true" />
              </span>
              <h2 className="contact-info-card__title">Working Hours</h2>
              <div className="contact-hours-list">
                {siteInfo.workingHours.map((slot) => (
                  <div key={slot.days} className="contact-hours-row">
                    <span>{slot.days}</span>
                    <strong>{slot.hours}</strong>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="contact-main__grid">
            <ContactForm initialService={initialService} />

            <aside className="contact-side">
              <div className="card location-card">
                <h2 className="location-card__title">Our Location</h2>
                <p className="location-card__address">{siteInfo.address}</p>

                <div
                  className="location-card__map-wrap"
                  role="img"
                  aria-label="Map pin for Alpha 1, Greater Noida"
                >
                  <div className="location-card__road-h" aria-hidden="true" />
                  <div className="location-card__road-v" aria-hidden="true" />
                  <div className="location-card__pin-box">
                    <span className="location-card__pin" aria-hidden="true">
                      <MapPin size={22} />
                    </span>
                    <span className="location-card__pin-label">PhysioCare Rehabilitation Center</span>
                  </div>
                </div>

                <p className="location-card__note">
                  Ground-floor clinic access with nearby patient drop-off and parking.
                </p>

                <a
                  href={siteInfo.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <Navigation size={16} aria-hidden="true" />
                  Get Directions
                </a>
              </div>

              <div className="card social-card">
                <h2 className="social-card__title">Connect With Us</h2>
                <p className="social-card__subtitle">
                  Follow movement tips, recovery guides, and clinic updates.
                </p>

                <div className="social-card__list">
                  {siteInfo.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICONS[social.name];
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="social-card__item"
                        aria-label={social.name}
                      >
                        <div className="social-card__left">
                          <span className="social-card__icon">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          <div>
                            <div className="social-card__name">{social.name}</div>
                            <div className="social-card__handle">{social.handle}</div>
                          </div>
                        </div>

                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
