import { profile } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Designed and built by me with React, Vite and a hand-rolled sand simulation.</p>
      </div>
    </footer>
  );
}
