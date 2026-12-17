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
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setExpanded(false); // Fecha o menu mobile automaticamente ao clicar
  };

  return (
    <header id="header" className="header">
      <Container>
        <Navbar
          expand="md"
          expanded={expanded}
          onToggle={setExpanded}
          className="p-0 flex-wrap justify-content-between align-items-center"
        >
          {/* Marca / Nome */}
          <div className="brand-wrapper">
            <h1 className="site-title mb-0">
              <a href="#header" aria-label="Iure Castro">
                Iure Castro
              </a>
            </h1>
            <p className="site-subtitle mb-0">
              Full Stack Web Developer<span></span>
            </p>
          </div>

          {/* Ícones sociais + Botão Hambúrguer sempre alinhados */}
          <div className="d-flex align-items-center gap-2 order-md-3">
            <div className="social-links d-flex align-items-center gap-2">
              <a
                href={personalInfo?.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin"
                aria-label="LinkedIn Profile"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href={personalInfo?.github || 'https://github.com/iurecastro'}
                target="_blank"
                rel="noopener noreferrer"
                className="github"
                aria-label="Github Profile"
              >
                <i className="bi bi-github"></i>
              </a>

               <a
                href={personalInfo?.linuxfoundation || 'https://app.lfx.dev/u/iurecastro'}
                target="_blank"
                rel="noopener noreferrer"
                className="linuxfoundation"
                aria-label="linuxfoundation"
              >
                <i className="bi bi-linux">LFX</i>
              </a>


              
              <DarkModeToggle />
            </div>
            <Navbar.Toggle aria-controls="main-navbar" className="border-0 shadow-none" />
          </div>

          {/* Lista de Links */}
          <Navbar.Collapse id="main-navbar" className="order-md-2 justify-content-center mt-3 mt-md-0">
            <Nav as="ul" className="nav-links gap-2 gap-md-4 text-center">
              {navItems.map((item) => (
                <Nav.Item as="li" key={item.id}>
                  <Nav.Link
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`nav-link py-2 ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </Container>
    </header>
  );
};

export default Header;
