import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { personalInfo } from '../../utils/data';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#header' },
    { label: 'About', href: '#about' },
    { label: 'Resume', href: '#resume' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: 'bi bi-linkedin', label: 'LinkedIn', href: personalInfo?.linkedin || 'https://linkedin.com/in/iurecastro' },
    { icon: 'bi bi-github', label: 'GitHub', href: personalInfo?.github || 'https://github.com/iurecastro' },
    { icon: 'bx bx-envelope', label: 'Email', href: `mailto:${personalInfo?.email || 'contact@iure.uk'}` }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4 align-items-start">
          {/* ===== COLUNA 1: MARCA ===== */}
          <Col lg={4} md={6} className="footer-brand">
            <h3 className="footer-title">
              <a href="#header" onClick={scrollToTop}>
                Iure Castro
              </a>
            </h3>
            <p className="footer-subtitle">Full Stack Web Developer</p>
            <p className="footer-description">
              Building secure, high-performance web solutions from London, UK.
            </p>
            <div className="footer-location">
              <i className="bx bx-map-pin"></i>
              <span>London, United Kingdom</span>
            </div>
          </Col>

          {/* ===== COLUNA 2: LINKS RÁPIDOS ===== */}
          <Col lg={4} md={6}>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} onClick={scrollToTop}>
                    <i className="bx bx-chevron-right"></i>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* ===== COLUNA 3: SOCIAL & CONTACTO ===== */}
          <Col lg={4} md={12}>
            <h4 className="footer-heading">Connect With Me</h4>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="social-icon"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
            <div className="footer-cta mt-4">
              <a href="#contact" className="btn-footer-cta" onClick={scrollToTop}>
                <i className="bx bx-mail-send me-2"></i>
                Let's Work Together
              </a>
            </div>
          </Col>
        </Row>

        {/* ===== SEPARADOR ===== */}
        <hr className="footer-divider" />

        {/* ===== BOTTOM BAR ===== */}
        <Row className="align-items-center gy-3">
          <Col md={6} className="text-center text-md-start">
            <div className="copyright">
              &copy; {currentYear} <strong>{personalInfo?.name || 'Iure Castro'}</strong>. All Rights Reserved.
            </div>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="credits">
              Designed & Built by <a href="https://iure.uk" target="_blank" rel="noopener noreferrer">Iure Castro</a>
            </div>
          </Col>
        </Row>
      </Container>

      {/* ===== BACK TO TOP ===== */}
      <button
        onClick={scrollToTop}
        className="back-to-top"
        aria-label="Back to top"
      >
        <i className="bx bx-up-arrow-alt"></i>
      </button>
    </footer>
  );
};

export default Footer;
