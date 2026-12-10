import { footerLinksLeft, footerLinksRight, socials } from '../../data.js'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container container--content">
        <div className="footer__top">
          <ul className="footer__links">
            {footerLinksLeft.map((link) => (
              <li key={link.id}>
                <a href="#">{link.title}</a>
              </li>
            ))}
          </ul>

          <a href="/" className="footer__logo">
            <img src="/images/logo.png" alt="Maynooth" width="122" height="24" />
          </a>

          <ul className="footer__links">
            {footerLinksRight.map((link) => (
              <li key={link.id}>
                <a href="#">{link.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="footer__socials">
          {socials.map((item) => (
            <li key={item.id}>
              <a href={item.href} aria-label={item.label}>
                <img src={item.icon} alt="" width="28" height="28" />
              </a>
            </li>
          ))}
        </ul>

        <div className="footer__bottom">
          <span>© 2010 — 2026</span>
          <a href="#">Privacy — Terms</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
