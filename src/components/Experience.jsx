import { experience } from '../data/content.js';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title="Where I’ve worked">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="job">
            <div className="job-head">
              <h3>
                {job.role} <span className="at">@ {job.company}</span>
              </h3>
              <p className="job-dates">{job.dates}</p>
            </div>
            <p className="job-summary">{job.summary}</p>
            <ul className="job-bullets">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <ul className="tags" aria-label="Technologies">
              {job.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
