import { Link } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import './AppointmentCTA.css';

export default function AppointmentCTA({
  eyebrow = 'Start Your Recovery',
  title = 'Your Journey to Better Movement Starts Here.',
  description = 'Take the first step towards a healthier and more active life.',
  buttonText = 'Book Your Appointment',
}) {
  return (
    <section className="appointment-cta">
      <div className="container">
        <div className="appointment-cta__box">
          <div className="appointment-cta__content">
            <span className="appointment-cta__eyebrow">{eyebrow}</span>
            <h2 className="appointment-cta__title">{title}</h2>
            <p className="appointment-cta__description">{description}</p>
          </div>

          <div className="appointment-cta__action">
            <Link to="/contact#appointment-form" className="btn btn--ghost-light">
              <CalendarCheck size={18} aria-hidden="true" />
              {buttonText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
