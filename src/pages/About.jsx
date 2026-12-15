import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpenCheck,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DoctorCard from '../components/DoctorCard';
import AppointmentCTA from '../components/AppointmentCTA';
import Reveal from '../components/Reveal';
import { servicesData } from '../data/services';
import { doctorsData } from '../data/doctors';
import { DynamicIcon } from '../utils/iconMap';
import aboutClinicImg from '../assets/images/about-clinic.jpg';
import facilityRehabImg from '../assets/images/facility-rehab.jpg';
import facilityRoomImg from '../assets/images/facility-room.jpg';
import './About.css';

const EXPERTISE_PILLARS = [
  {
    icon: Award,
    title: 'Clinical Expertise',
    description:
      'Care grounded in musculoskeletal, orthopedic, sports, and neurological physiotherapy principles.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Focused Treatment',
    description:
      'We prioritize clear communication, active listening, and comfortable pacing throughout every visit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Individual Rehabilitation Plans',
    description:
      'Assessments guide structured milestones matched to your symptoms, schedule, and daily movement needs.',
  },
  {
    icon: Sparkles,
    title: 'Modern Treatment Techniques',
    description:
      'Balanced integration of skilled manual therapy, therapeutic exercise progressions, and ergonomic education.',
  },
  {
    icon: BookOpenCheck,
    title: 'Continuous Improvement',
    description:
      'Ongoing clinical reflection and up-to-date rehabilitation practices to support safe, effective recovery.',
  },
];

const TREATMENT_METHODS = [
  {
    title: 'Manual Therapy',
    description:
      'Targeted joint mobilization and soft tissue release techniques designed to ease stiffness and improve movement comfort.',
  },
  {
    title: 'Exercise-Based Rehabilitation',
    description:
      'Progressive, supervised movement programs that rebuild tissue resilience and restore everyday confidence.',
  },
  {
    title: 'Pain Management',
    description:
      'Gentle unloading strategies, pacing guidance, and posture adjustments to calm irritation without overstraining.',
  },
  {
    title: 'Post-Operative Recovery',
    description:
      'Structured recovery aligned with surgical healing phases to safely restore range of motion and strength.',
  },
  {
    title: 'Functional Movement Training',
    description:
      'Practical retraining for walking, stair climbing, lifting, and workplace or sport-specific movements.',
  },
  {
    title: 'Strength and Mobility Improvement',
    description:
      'Balanced conditioning and flexibility drills aimed at preventing recurring flare-ups over the long term.',
  },
];

const WHY_CHOOSE_US = [
  {
    icon: ClipboardCheck,
    title: 'Personalized Treatment Plans',
    description:
      'Every care plan is shaped around your specific assessment findings rather than a one-size-fits-all routine.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Centered Approach',
    description:
      'Unrushed appointments where your comfort, questions, and recovery goals remain central.',
  },
  {
    icon: UserCheck,
    title: 'Qualified Professionals',
    description:
      'Clinicians trained across orthopedic, sports, post-surgical, and neurological rehabilitation.',
  },
  {
    icon: Building2,
    title: 'Modern Rehabilitation Facilities',
    description:
      'Bright, spacious exercise areas and well-equipped private rooms designed for focused sessions.',
  },
  {
    icon: ShieldCheck,
    title: 'Supportive Environment',
    description:
      'A calm, welcoming clinic atmosphere that helps reduce anxiety and encourages steady participation.',
  },
  {
    icon: Compass,
    title: 'Focus on Long-Term Recovery',
    description:
      'Education on posture, self-management, and movement habits to help protect your progress.',
  },
];

const PATIENT_CARE_HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    title: 'Calm Patient Experience',
    description:
      'Thoughtful scheduling and attentive one-on-one guidance ensure you always feel supported and heard.',
  },
  {
    icon: ShieldCheck,
    title: 'Cleanliness & Hygiene Standards',
    description:
      'Treatment tables, mats, and shared rehabilitation equipment are sanitized thoroughly between every session.',
  },
  {
    icon: Activity,
    title: 'Dedicated Rehab Equipment',
    description:
      'Modern mobility tools, resistance bands, reformers, and balance stations support structured progression.',
  },
  {
    icon: Building2,
    title: 'Accessible Treatment Spaces',
    description:
      'Private rooms for manual therapy paired with an open, sunlit studio for guided functional exercises.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us | PhysioCare Rehabilitation Center';
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container about-hero__grid">
          <div>
            <span className="eyebrow">About PhysioCare</span>
            <h1 className="about-hero__title">
              Dedicated to Helping You Move Without Limits.
            </h1>
            <p className="about-hero__lead">
              PhysioCare Rehabilitation Center brings together evidence-informed physiotherapy,
              attentive clinical guidance, and a calm healing environment to help people recover
              strength, ease pain, and return to everyday life with confidence.
            </p>
            <Link to="/contact#appointment-form" className="btn btn--primary">
              <CalendarCheck size={18} aria-hidden="true" />
              Schedule an Assessment
            </Link>
          </div>

          <div className="about-hero__media">
            <img
              src={facilityRehabImg}
              alt="Sunlit physiotherapy rehabilitation exercise studio at PhysioCare"
              className="about-hero__image"
            />
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Reveal>
            <div className="about-story__grid">
              <div className="about-story__media">
                <img
                  src={aboutClinicImg}
                  alt="Physiotherapist consulting with a patient at a clinic desk"
                  loading="lazy"
                  className="about-story__image"
                />
              </div>

              <div>
                <span className="eyebrow">Our Story</span>
                <h2 className="about-story__title">
                  Built on Attentive Care &amp; Meaningful Recovery
                </h2>
                <p className="about-story__text">
                  PhysioCare Rehabilitation Center was envisioned as a welcoming clinic where
                  individuals recovering from pain, injury, or surgery receive unhurried,
                  thoughtful care. Too often, recovery feels rushed or fragmented; our purpose is to
                  offer a calmer, clearer path forward.
                </p>
                <p className="about-story__text">
                  Our rehabilitation philosophy combines hands-on manual techniques with purposeful
                  movement education. Rather than focusing solely on short-term symptom relief, we
                  work alongside each patient to restore joint mobility, rebuild functional
                  strength, and improve everyday quality of life.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our Mission & Vision"
            subtitle="Guiding principles that shape every assessment, treatment plan, and patient interaction."
          />

          <Reveal>
            <div className="grid-2">
              <article className="card mission-card mission-card--primary">
                <span className="mission-card__icon">
                  <Target size={24} aria-hidden="true" />
                </span>
                <h3 className="mission-card__title">Our Mission</h3>
                <p className="mission-card__text">
                  To provide personalized, evidence-informed physiotherapy and rehabilitation services
                  that support recovery and improve quality of life.
                </p>
              </article>

              <article className="card mission-card mission-card--soft">
                <span className="mission-card__icon">
                  <Eye size={24} aria-hidden="true" />
                </span>
                <h3 className="mission-card__title">Our Vision</h3>
                <p className="mission-card__text">
                  To become a trusted destination for quality physiotherapy and rehabilitation care.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Experience & Expertise"
            title="Clinical Rigor Paired with Compassionate Support"
            subtitle="Our practice centers on careful evaluation, individualized progressions, and continuous clinical growth."
          />

          <Reveal>
            <div className="grid-3">
              {EXPERTISE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.title} className="card feature-card">
                    <span className="feature-card__icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="feature-card__title">{pillar.title}</h3>
                    <p className="feature-card__text">{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services & Specializations"
            title="Comprehensive Physiotherapy Services"
            subtitle="Detailed support across orthopedic, sports, spine, post-surgical, and neurological rehabilitation."
          />

          <Reveal>
            <div className="grid-2">
              {servicesData.map((service) => (
                <article key={service.id} className="card about-service-card">
                  <div className="about-service-card__head">
                    <span className="about-service-card__icon">
                      <DynamicIcon name={service.icon} size={23} />
                    </span>
                    <h3 className="about-service-card__title">{service.title}</h3>
                  </div>

                  <p className="about-service-card__desc">{service.fullDescription}</p>

                  <div className="about-service-card__ideal">
                    <strong>Ideal for:</strong> {service.idealFor}
                  </div>

                  <ul className="about-service-card__list">
                    {service.focusAreas.map((area) => (
                      <li key={area} className="about-service-card__item">
                        <CheckCircle2
                          size={16}
                          className="about-service-card__check"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}#appointment-form`}
                    className="btn btn--secondary btn--sm"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    Request Consultation
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--mint">
        <div className="container">
          <SectionHeading
            eyebrow="How We Treat"
            title="Our Treatment Methods"
            subtitle="A practical, milestone-driven combination of hands-on care and guided movement."
          />

          <Reveal>
            <div className="grid-3">
              {TREATMENT_METHODS.map((method, idx) => (
                <article key={method.title} className="card feature-card">
                  <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>
                    Method 0{idx + 1}
                  </span>
                  <h3 className="feature-card__title">{method.title}</h3>
                  <p className="feature-card__text">{method.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Our Team"
            title="Physiotherapist Profiles"
            subtitle="Meet our physiotherapists specializing in orthopedic, sports, post-surgical, and neurological rehabilitation."
          />

          <Reveal>
            <div className="grid-3">
              {doctorsData.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} showTags />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Care Centered on Sustainable Outcomes"
            subtitle="Every detail of our clinic workflow is built to make rehabilitation clear, supportive, and effective."
          />

          <Reveal>
            <div className="grid-3">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="card card--interactive feature-card">
                    <span className="feature-card__icon">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="feature-card__title">{item.title}</h3>
                    <p className="feature-card__text">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Patient Care & Facilities"
            title="A Clean, Supportive Space Built for Comfort"
            subtitle="From private consultation suites to our sunlit rehabilitation studio, your safety and comfort come first."
          />

          <Reveal>
            <div className="care-grid">
              <div className="care-list">
                {PATIENT_CARE_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article key={item.title} className="card care-item">
                      <span className="care-item__icon">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="care-item__title">{item.title}</h3>
                        <p className="care-item__text">{item.description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="care-gallery">
                <div className="care-gallery__frame">
                  <img
                    src={facilityRoomImg}
                    alt="Clean, serene private physiotherapy treatment room"
                    loading="lazy"
                    className="care-gallery__image"
                  />
                </div>
                <div className="care-gallery__frame">
                  <img
                    src={facilityRehabImg}
                    alt="Rehabilitation exercise area with reformer and resistance equipment"
                    loading="lazy"
                    className="care-gallery__image"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA
        eyebrow="Ready to Begin?"
        title="Take the Next Step Toward Comfortable Movement."
        description="Reach out to our team to schedule an initial physiotherapy consultation or ask about a rehabilitation program."
        buttonText="Book Your Appointment"
      />
    </>
  );
}
