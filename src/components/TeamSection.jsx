import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import TeamMemberCard from './TeamMemberCard';
import { employees } from '../data/employees';
import Reveal from './Reveal';

/**
 * Reusable Team section.
 * The first three employees are shown as passport-style portraits; the rest
 * are listed in a text directory so no employee data is lost.
 *
 * @param {Object} options
 * @param {number|null} options.max - Maximum number of employees to display (defaults to all)
 * @param {string} options.page - 'home' or 'about' (defaults to 'about')
 * @param {string} options.layout - 'featured' (large portraits + directory) or 'grid' (compact 4-column cards)
 * @param {string} options.viewAllText - Label for the view-all button
 * @param {string} options.viewAllHref - Destination for the view-all button
 */
export default function TeamSection({
  max = null,
  page = 'about',
  layout = 'featured',
  viewAllText = 'View All Team Members',
  viewAllHref = '/about',
}) {
  const employeesToShow = max ? employees.slice(0, max) : employees;
  const featured = employeesToShow.slice(0, 3);
  const roster = employeesToShow.slice(3);
  const showViewAll = page !== 'about' && max !== null && employees.length > employeesToShow.length;

  return (
    <section id="team" className="section team-section" aria-labelledby="team-title">
      <div className="container">
        <div className="team-section__head">
          <div>
            <Reveal>
              <div className="section-index">05 / Our Team</div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="team-title" className="h2 team-section__title">
                Meet our team.
                <br />
                <span className="gradient-text">The people</span> behind the work.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="team-section__copy">
              Designers, engineers and strategists working side by side — small senior teams with a
              shared standard for the products we put into the world.
            </p>
          </Reveal>
        </div>

        {layout === 'grid' ? (
          <div className="team-grid">
            {employeesToShow.map((employee, index) => (
              <TeamMemberCard
                key={employee.id}
                employee={employee}
                variant="grid"
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="team-featured">
            {featured.map((employee) => (
              <TeamMemberCard key={employee.id} employee={employee} variant="featured" />
            ))}
          </div>
        )}

        {layout !== 'grid' && roster.length > 0 && (
          <div className="team-roster">
            <div className="team-roster__head">
              <span>Team directory</span>
              <span>
                {roster.length} more {roster.length === 1 ? 'specialist' : 'specialists'}
              </span>
            </div>
            <div className="team-roster__list">
              {roster.map((employee, index) => (
                <TeamMemberCard
                  key={employee.id}
                  employee={employee}
                  variant="roster"
                  index={featured.length + index}
                />
              ))}
            </div>
          </div>
        )}

        {showViewAll && (
          <Reveal delay={0.2} className="team-actions team-view-all">
            <Link to={viewAllHref} className="btn btn--ghost">
              {viewAllText} <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
