import React, { useState, useEffect } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { personalInfo } from '../../utils/data';
import DarkModeToggle from '../DarkModeToggle/DarkModeToggle';
import './Header.css';

const navItems = [
  { id: 'header', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState('header');

  // Scroll Spy para marcar o link activo
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    // Fecha o menu mobile ao clicar (truque: despacha um evento de resize ou usa state do Bootstrap)
    // Para simplicidade e robustez, vamos deixar o Bootstrap gerir, 
    // mas adicionamos um listener se quiseres fechar manual:
    const navCollapse = document.getElementById('main-navbar');
    if (navCollapse && navCollapse.classList.contains('show')) {
      // Força o fechamento clicando no toggler ou removendo a classe
      // O ideal é usar o hook useCollapse do react-bootstrap se necessário,
      // mas vamos confiar no onClick padrão + CSS para fechar visualmente se possível.
    }
  };

  return (
    <header id="header" className="header">
      <Container>
        <Navbar expand="lg" className="custom-navbar py-0" variant="dark">
          <Container fluid className="px-0">
            
            {/* --- BRAND (Logo) --- */}
            <Navbar.Brand href="#header" className="brand-wrapper d-flex flex-column me-0">
              <h1 className="site-title mb-0">Iure Castro</h1>
              <span className="site-subtitle d-none d-lg-block">Full Stack Web Developer</span>
            </Navbar.Brand>

            {/* --- TOGGLER (Mobile) --- */}
            <Navbar.Toggle 
              aria-controls="basic-navbar-nav" 
              className="border-0 shadow-none custom-toggler"
            />

            {/* --- MENU (Collapsible) --- */}
            <Navbar.Collapse id="basic-navbar-nav" className="justify-content-lg-center">
              <Nav className="nav-links mx-auto py-3 py-lg-0">
                {navItems.map((item) => (
                  <Nav.Link
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`nav-link position-relative ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </Nav.Link>
                ))}
              </Nav>

              {/* --- SOCIAL & DARK MODE --- */}
              <div className="header-actions d-flex align-items-center gap-3 justify-content-center justify-content-lg-end pb-3 pb-lg-0">
                <div className="social-links d-flex align-items-center gap-3">
                  <a href={personalInfo?.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href={personalInfo?.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <i className="bi bi-github"></i>
                  </a>
                  <a href="https://app.lfx.dev/u/iurecastro" target="_blank" rel="noopener noreferrer" aria-label="LFX">
                    <span className="lfx-badge">LFX</span>
                  </a>
                </div>
                <div className="vr vertical-divider d-none d-lg-block"></div>
                <DarkModeToggle />
              </div>
            </Navbar.Collapse>

          </Container>
        </Navbar>
      </Container>
    </header>
  );
};

export default Header;
