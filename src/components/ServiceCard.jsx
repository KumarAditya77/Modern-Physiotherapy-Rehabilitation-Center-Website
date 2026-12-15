import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '../utils/iconMap';
import './ServiceCard.css';

export default function ServiceCard({ service, onSelect }) {
  return (
    <article className="card card--interactive service-card">
      <div className="service-card__icon-wrap">
        <DynamicIcon name={service.icon} size={25} />
      </div>

      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.shortDescription}</p>

      <button
        type="button"
        className="service-card__btn"
        onClick={() => onSelect(service)}
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </article>
  );
}
