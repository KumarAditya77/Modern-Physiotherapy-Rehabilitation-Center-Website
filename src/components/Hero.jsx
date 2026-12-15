import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CalendarCheck, HeartHandshake, ShieldCheck } from 'lucide-react';
import heroPhysioImg from '../assets/images/hero-physio.jpg';
import './Hero.css';

const TRUST_INDICATORS = [
  {
    icon: ShieldCheck,
    title: 'Experienced Therapists',
    subtitle: 'Qualified clinical care',
  },
  {
    icon: HeartHandshake,
    title: 'Personalized Care',
    subtitle: 'One-on-one recovery plans',
  },
  {
    icon: Building2,
    title: 'Modern Facilities',
    subtitle: 'Clean, calming clinic space',
  },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow hero__eyebrow">PhysioCare Rehabilitation Center</span>
          <h1 className="hero__title">
            Move Better. Feel Better.{' '}
            <span className="hero__title-accent">Live Pain-Free.</span>
          </h1>
          <p className="hero__description">
            Personalized physiotherapy and rehabilitation solutions designed to restore movement,
            reduce pain, and help you live a healthier, more active life.
          </p>

          <div className="hero__actions">
            <Link to="/contact#appointment-form" className="btn btn--primary">
              <CalendarCheck size={18} aria-hidden="true" />
              Book an Appointment
            </Link>
            <a href="#services" className="btn btn--secondary">
              Explore Our Services
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__trust" aria-label="Key clinic highlights">
            {TRUST_INDICATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="hero__trust-item">
                  <span className="hero__trust-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="hero__trust-title">{item.title}</div>
                    <div className="hero__trust-sub">{item.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__image-frame">
            <img
              src={heroPhysioImg}
              alt="Physiotherapist guiding a patient through a gentle shoulder mobility exercise in a bright modern clinic"
              className="hero__image"
            />
          </div>

          <div className="hero__floating-card">
            <span className="hero__floating-badge">
              <HeartHandshake size={20} aria-hidden="true" />
            </span>
            <div>
              <div className="hero__floating-title">Patient-Centered Recovery</div>
              <div className="hero__floating-text">
                Evidence-informed sessions tailored to your pace and comfort.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
