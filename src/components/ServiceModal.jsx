import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { DynamicIcon } from '../utils/iconMap';
import './ServiceModal.css';

export default function ServiceModal({ service, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!service) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="service-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="service-modal__dialog">
        <div className="service-modal__header">
          <div className="service-modal__title-wrap">
            <span className="service-modal__icon">
              <DynamicIcon name={service.icon} size={24} />
            </span>
            <h3 id="service-modal-title" className="service-modal__title">
              {service.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="service-modal__close"
            onClick={onClose}
            aria-label="Close service details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="service-modal__body">{service.fullDescription}</p>

        <div className="service-modal__ideal">
          <strong>Ideal for:</strong> {service.idealFor}
        </div>

        <h4 className="service-modal__subtitle">Key Rehabilitation Focus</h4>
        <ul className="service-modal__list">
          {service.focusAreas.map((area) => (
            <li key={area} className="service-modal__list-item">
              <CheckCircle2 size={18} className="service-modal__check" aria-hidden="true" />
              <span>{area}</span>
            </li>
          ))}
        </ul>

        <div className="service-modal__actions">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}#appointment-form`}
            className="btn btn--primary btn--sm"
            onClick={onClose}
          >
            <CalendarCheck size={16} aria-hidden="true" />
            Enquire About This Service
          </Link>
        </div>
      </div>
    </div>
  );
}
