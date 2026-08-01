import { socials } from '../data/socials'
import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#hero" className="footer__logo">
          Govind Datwase
        </a>

        <div className="footer__socials">
          {socials.map(({ name, url, icon: Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="footer__social-link"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="footer__copyright">
          © 2026 Govind Datwase. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
