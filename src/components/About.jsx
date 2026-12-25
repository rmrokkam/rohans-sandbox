import Headshot from '../assets/headshot.jpg';
import { profile } from '../data/content.js';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about" index="01" label="About" title="A bit about me">
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I&rsquo;m a software engineer in Minneapolis, focused on scalable, secure,
            distributed backend systems and the full-stack applications built on top of them. I
            studied Computer Science at the University of Minnesota – Twin Cities (B.A., minor in
            Leadership, 2024).
          </p>
          <p>
            I started out automating QA for nationwide EMS software at ImageTrend, then spent
            almost a year as a contract full-stack developer at Data Architecture Inc., shipping
            Java, Spring Boot and React apps on Azure. Today at Phaedon I build microservices and
            async pipelines for the Hilton Honors and Hyatt loyalty platforms, on AWS with Kafka,
            Redis and Kubernetes.
          </p>
          <p>
            Lately I&rsquo;ve also been working on Gen AI tooling: extending an internal
            Claude-powered RAG chatbot, from chunking logic that improves retrieval to the
            latency and error handling that make it dependable. I like work where correctness and
            performance both matter.
          </p>
        </div>

        <aside className="about-card">
          <img src={Headshot} alt={`Portrait of ${profile.name}`} width="320" height="320" loading="lazy" />
          <dl>
            <div>
              <dt>Now</dt>
              <dd>Software Developer, Phaedon</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>B.A. Computer Science, UMN ’24</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
