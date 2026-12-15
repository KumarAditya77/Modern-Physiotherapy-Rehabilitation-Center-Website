import './FacilityCard.css';

export default function FacilityCard({ facility }) {
  return (
    <article className="card card--interactive facility-card">
      <div className="facility-card__media">
        <img
          src={facility.image}
          alt={facility.alt}
          loading="lazy"
          className="facility-card__image"
        />
        <span className="facility-card__badge">{facility.category}</span>
      </div>

      <div className="facility-card__body">
        <h3 className="facility-card__title">{facility.title}</h3>
        <p className="facility-card__description">{facility.description}</p>
      </div>
    </article>
  );
}
