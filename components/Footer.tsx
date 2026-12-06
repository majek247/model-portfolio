import { Availability } from './Header';

export default function Footer() {
  return (
    <footer className="footer shell">
      <div className="footer-top">
        <a href="/" className="footer-logo">
          MUIZ
        </a>

        <nav aria-label="Footer navigation">
          <a href="/freelance-photographer-in-lagos">Photography</a>
          <a href="/modelling">Modelling</a>
          <a href="/#about">Profile</a>
          <a href="/#booking">Booking</a>
          <a href="/journal">Journal</a>
        </nav>

        <a className="footer-status" href="/#booking">
          <Availability />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MUIZ. All rights reserved.</span>
      </div>
    </footer>
  );
}