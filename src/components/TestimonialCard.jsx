import { Quote, Star } from 'lucide-react';
import './TestimonialCard.css';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="card testimonial-card">
      <div className="testimonial-card__top">
        <div
          className="testimonial-card__stars"
          aria-label={`Rated ${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: testimonial.rating }).map((_, idx) => (
            <Star key={idx} size={16} fill="currentColor" aria-hidden="true" />
          ))}
        </div>

        <Quote size={24} className="testimonial-card__quote-icon" aria-hidden="true" />
      </div>

      <p className="testimonial-card__review">"{testimonial.review}"</p>

      <div className="testimonial-card__footer">
        <div className="testimonial-card__name">{testimonial.patientName}</div>
        <div className="testimonial-card__category">{testimonial.treatmentCategory}</div>
      </div>
    </article>
  );
}
