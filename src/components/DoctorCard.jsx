import './DoctorCard.css';

export default function DoctorCard({ doctor, showTags = false }) {
  return (
    <article className="card card--interactive doctor-card">
      <div className="doctor-card__media">
        <img
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.designation}`}
          loading="lazy"
          className="doctor-card__image"
        />
      </div>

      <div className="doctor-card__body">
        <h3 className="doctor-card__name">{doctor.name}</h3>
        <p className="doctor-card__designation">{doctor.designation}</p>
        <p className="doctor-card__meta">{doctor.qualifications}</p>
        <p className="doctor-card__spec">Specialization: {doctor.specialization}</p>
        <p className="doctor-card__bio">{doctor.bio}</p>

        {showTags && doctor.focusTags && (
          <div className="doctor-card__tags" aria-label="Areas of focus">
            {doctor.focusTags.map((tag) => (
              <span key={tag} className="doctor-card__tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
