import { profile, stats } from '../data/content.js';
import SandCanvas from './SandCanvas.jsx';
import { ArrowRightIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-meta">
            <PinIcon size={15} /> {profile.location} · Software Developer at Phaedon
          </p>
          <h1 id="hero-title">
            Hi, I&rsquo;m Rohan.
            <span className="hero-sub"> I build backend systems that move a lot of data, reliably.</span>
          </h1>
          <p className="lead">
            I build the Java, Kotlin and Spring Boot microservices behind the Hilton Honors and
            Hyatt loyalty platforms: event-driven pipelines on AWS and Kafka that handle 1M+
            transactions a day. I also work on Gen AI tooling, extending a Claude-powered RAG
            assistant used inside the company.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              See my work <ArrowRightIcon size={16} />
            </a>
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noopener">
              <FileIcon size={16} /> Resume
            </a>
            <span className="social">
              <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub">
                <GitHubIcon size={20} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <MailIcon size={20} />
              </a>
            </span>
          </div>
        </div>

        <SandCanvas />
      </div>

      <div className="container">
        <ul className="stats" aria-label="Highlights">
          {stats.map((s) => (
            <li key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
