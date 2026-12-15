import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { servicesData } from '../data/services';
import { siteInfo } from '../data/siteInfo';
import './Footer.css';

const SOCIAL_ICONS = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="footer__brand">
              <BrandLogo size={36} />
              <span className="footer__brand-name">{siteInfo.brandName}</span>
            </Link>
            <p className="footer__description">{siteInfo.tagline}</p>

            <div className="footer__socials" aria-label="Social media">
              {siteInfo.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="footer__social-link"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              <li>
                <Link to="/" className="footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer__link">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact#appointment-form" className="footer__link">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Our Services</h3>
            <ul className="footer__list">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}#appointment-form`}
                    className="footer__link"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact Information</h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <MapPin size={17} className="footer__contact-icon" aria-hidden="true" />
                <span>{siteInfo.address}</span>
              </li>
              <li className="footer__contact-item">
                <Phone size={17} className="footer__contact-icon" aria-hidden="true" />
                <a href={siteInfo.phoneHref} className="footer__link">
                  {siteInfo.phone}
                </a>
              </li>
              <li className="footer__contact-item">
                <Mail size={17} className="footer__contact-icon" aria-hidden="true" />
                <a href={siteInfo.emailHref} className="footer__link">
                  {siteInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear} {siteInfo.brandName}. All rights reserved.
          </p>
          <p>Compassionate Physiotherapy &amp; Rehabilitation Care</p>
        </div>
      </div>
    </footer>
  );
}
