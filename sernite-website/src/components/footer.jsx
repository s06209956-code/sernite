import './footer.css';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>SERNITE<span>.</span></h2>
          <p>
            Empowering businesses with innovative
            technology solutions and digital experiences.
          </p>
        </div>

        <nav className="footer-links" aria-label="Quick links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#projects">Projects</a>
        </nav>

        <nav className="footer-links" aria-label="Footer services">
          <h3>Our Services</h3>
          <a href="#services">Web Development</a>
          <a href="#services">App Development</a>
          <a href="#services">UI/UX Design</a>
          <a href="#services">Digital Solutions</a>
        </nav>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: info@sernite.com</p>
          <p>Website: www.sernite.com</p>
          <a href="#contact">Send an Inquiry →</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Sernite. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;