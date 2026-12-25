import { useRef, useState } from 'react';
import { emailjsConfig, profile } from '../data/content.js';
import Section from './Section.jsx';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Loaded on demand so the email SDK isn't part of the first page load.
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, formRef.current, {
        publicKey: emailjsConfig.publicKey,
      });
      formRef.current.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" index="05" label="Contact" title="Let’s talk">
      <div className="contact-grid">
        <div className="contact-copy">
          <p>
            Hiring for a backend or full-stack role, have a project in mind, or just want to
            compare notes on Spring Boot and Kafka? My inbox is open.
          </p>
          <ul className="contact-links">
            <li>
              <MailIcon /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <LinkedInIcon />
              <a href={profile.linkedin} target="_blank" rel="noopener">
                linkedin.com/in/rohanrokkam
              </a>
            </li>
            <li>
              <GitHubIcon />
              <a href={profile.github} target="_blank" rel="noopener">
                github.com/rmrokkam
              </a>
            </li>
          </ul>
        </div>

        <form ref={formRef} className="contact-form" onSubmit={onSubmit}>
          <div className="field-row">
            <label>
              Name
              <input name="user_name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="user_email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" rows="6" required />
          </label>
          <div className="form-foot">
            <button className="btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form-status is-${status}`} role="status">
              {status === 'sent' && 'Thanks, your message is on its way. I’ll be in touch soon.'}
              {status === 'error' && (
                <>
                  That didn&rsquo;t go through. Please email me directly at{' '}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
