import Reveal from './Reveal';

/**
 * Team member presentation.
 * - variant="featured" renders the three passport-style portraits at the top.
 * - variant="roster" renders the remaining employee data without adding more images.
 */
export default function TeamMemberCard({ employee, variant = 'featured', index = 0 }) {
  const { name, designation, description, image } = employee;

  if (variant === 'grid') {
    return (
      <Reveal className={`team-card${index < 3 ? ' team-card--spotlight' : ''}`}>
        <div className="team-card__image-wrapper">
          <img
            src={`/employee photos/${image}`}
            alt={`Portrait of ${name}, ${designation}`}
            loading="lazy"
            width="1024"
            height="1536"
          />
        </div>
        <div className="team-card__content">
          <h3 className="team-card__name">{name}</h3>
          <span className="team-card__designation">{designation}</span>
          <p className="team-card__description">{description}</p>
        </div>
      </Reveal>
    );
  }

  if (variant === 'roster') {
    return (
      <Reveal className="team-roster__item">
        <span className="team-roster__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 className="team-roster__name">{name}</h3>
          <span className="team-roster__role">{designation}</span>
          <p className="team-roster__description">{description}</p>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal className="team-featured__item">
      <figure className="team-featured__figure">
        <div className="team-featured__image">
          <img
            src={`/employee photos/${image}`}
            alt={`Portrait of ${name}, ${designation}`}
            loading="lazy"
            width="1024"
            height="1536"
          />
          <span className="team-featured__badge">KODEWAR Team</span>
        </div>
        <figcaption className="team-featured__content">
          <span className="team-featured__role">{designation}</span>
          <h3 className="team-featured__name">{name}</h3>
          <p className="team-featured__description">{description}</p>
        </figcaption>
      </figure>
    </Reveal>
  );
}
