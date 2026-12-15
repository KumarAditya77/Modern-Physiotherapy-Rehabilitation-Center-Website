import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import DoctorCard from '../components/DoctorCard';
import TestimonialCard from '../components/TestimonialCard';
import FacilityCard from '../components/FacilityCard';
import AppointmentCTA from '../components/AppointmentCTA';
import Reveal from '../components/Reveal';
import { servicesData, treatmentApproaches } from '../data/services';
import { doctorsData } from '../data/doctors';
import { testimonialsData } from '../data/testimonials';
import { facilitiesData } from '../data/facilities';
import { DynamicIcon } from '../utils/iconMap';
import aboutClinicImg from '../assets/images/about-clinic.jpg';
import './Home.css';

export default function Home() {
  const [selectedService, setSelectedService] = useState(null);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    document.title = 'PhysioCare Rehabilitation Center | Physiotherapy & Recovery';
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const itemsPerPage = isMobile ? 1 : 2;
  const totalPages = Math.ceil(testimonialsData.length / itemsPerPage);
  const safePage = testimonialPage % totalPages;
  const visibleTestimonials = testimonialsData.slice(
    safePage * itemsPerPage,
    safePage * itemsPerPage + itemsPerPage
  );

  const handlePrevTestimonial = () => {
    setTestimonialPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNextTestimonial = () => {
    setTestimonialPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <>
      <Hero />

      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="home-about__grid">
              <div className="home-about__media">
                <img
                  src={aboutClinicImg}
                  alt="Physiotherapist speaking attentively with a patient during an individual clinical assessment"
                  loading="lazy"
                  className="home-about__image"
                />
              </div>

              <div className="home-about__content">
                <span className="eyebrow">About Our Center</span>
                <h2 className="home-about__title">
                  Thoughtful, Patient-First Physiotherapy Built Around Your Recovery
                </h2>
                <p className="home-about__lead">
                  At PhysioCare Rehabilitation Center, we believe effective recovery begins by
                  listening closely. Rather than rushing through generic routines, our clinicians
                  take time to understand your movement history, daily responsibilities, and comfort
                  goals.
                </p>
                <p className="home-about__lead">
                  Combining hands-on manual therapy with guided exercise progression, we focus on
                  steady, sustainable improvement in strength, flexibility, and confidence.
                </p>

                <ul className="home-about__pillars">
                  <li className="home-about__pillar">
                    <CheckCircle2
                      size={19}
                      className="home-about__pillar-icon"
                      aria-hidden="true"
                    />
                    <span>Thorough one-on-one initial movement evaluations</span>
                  </li>
                  <li className="home-about__pillar">
                    <CheckCircle2
                      size={19}
                      className="home-about__pillar-icon"
                      aria-hidden="true"
                    />
                    <span>Clear home-exercise education for lasting progress</span>
                  </li>
                  <li className="home-about__pillar">
                    <CheckCircle2
                      size={19}
                      className="home-about__pillar-icon"
                      aria-hidden="true"
                    />
                    <span>Calm, hygienic treatment rooms and dedicated rehab space</span>
                  </li>
                </ul>

                <Link to="/about" className="btn btn--primary">
                  Learn More About Us
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services & Treatments"
            title="Targeted Rehabilitation Programs for Every Stage of Recovery"
            subtitle="Explore our core physiotherapy services. Select any treatment card to view key clinical focus areas and enquiry options."
          />

          <Reveal>
            <div className="grid-3">
              {servicesData.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onSelect={(item) => setSelectedService(item)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--mint">
        <div className="container">
          <SectionHeading
            eyebrow="Our Methodology"
            title="Treatment Approaches & Specializations"
            subtitle="Our structured clinical framework blends hands-on care with progressive movement training to support long-term mobility."
          />

          <Reveal>
            <div className="grid-3">
              {treatmentApproaches.map((approach, index) => (
                <article key={approach.id} className="card approach-card">
                  <div className="approach-card__top">
                    <span className="approach-card__icon">
                      <DynamicIcon name={approach.icon} size={22} />
                    </span>
                    <span className="approach-card__step">0{index + 1}</span>
                  </div>
                  <h3 className="approach-card__title">{approach.title}</h3>
                  <p className="approach-card__text">{approach.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Clinical Team"
            title="Meet Our Physiotherapy Experts"
            subtitle="Dedicated clinicians focused on attentive care, clear communication, and evidence-informed movement therapy."
          />

          <Reveal>
            <div className="grid-3">
              {doctorsData.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Patient Stories"
            title="What Recovery Feels Like at PhysioCare"
            subtitle="Read how personalized physiotherapy supports strength, mobility, and confidence in daily life."
          />

          <Reveal>
            <div className="testimonials-carousel__viewport" aria-live="polite">
              {visibleTestimonials.map((item) => (
                <TestimonialCard key={item.id} testimonial={item} />
              ))}
            </div>

            <div className="testimonials-carousel__controls">
              <button
                type="button"
                className="testimonials-carousel__btn"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonials"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="testimonials-carousel__dots" role="tablist" aria-label="Testimonial slides">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safePage === idx}
                    aria-label={`Show testimonial group ${idx + 1}`}
                    className={`testimonials-carousel__dot ${
                      safePage === idx ? 'testimonials-carousel__dot--active' : ''
                    }`}
                    onClick={() => setTestimonialPage(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="testimonials-carousel__btn"
                onClick={handleNextTestimonial}
                aria-label="Next testimonials"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Facilities & Environment"
            title="Designed for Calm, Clean & Effective Rehabilitation"
            subtitle="Every area of our center is thoughtfully arranged to make exercise progression safe, hygienic, and welcoming."
          />

          <Reveal>
            <div className="grid-2">
              {facilitiesData.map((facility) => (
                <FacilityCard key={facility.id} facility={facility} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />

      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}
