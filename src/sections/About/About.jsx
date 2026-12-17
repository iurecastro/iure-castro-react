import React from 'react';
import { Container, Row, Col, Image, Badge } from 'react-bootstrap';
import { personalInfo, aboutStats, aboutSkills, aboutHighlights } from '../../utils/data';
import './About.css';

import meImg from '../../assets/img/me3.jpg';

const About = () => {
  return (
    <section id="about" className="about section">
      <Container>
        {/* ===== SECTION TITLE ===== */}
        <div className="section-title" id="aboutSection">
          <h2>About</h2>
          <p>Learn more about me</p>
        </div>

        {/* ===== MAIN CONTENT ===== */}
        <Row className="align-items-center mb-5">
          {/* --- Photo Column --- */}
          <Col lg={4} className="mb-4 mb-lg-0">
            <div className="profile-wrapper">
              <div className="profile-ring">
                <Image
                  
                    src={meImg} 
                  fluid
                  roundedCircle
                  className="profile-img"
                  alt="Iure Castro - Full Stack Web Developer"
                />
              </div>
              <div className="profile-badge">
                <i className="bx bx-map-pin"></i>
                <span>London, UK</span>
              </div>
            </div>
          </Col>

          {/* --- Text Column --- */}
          <Col lg={8}>
            <h3 className="about-heading">
              Full Stack Web Developer
              <span className="wave"> 👋</span>
            </h3>
            <p className="about-intro">
              I am a developer with a strong background in building dynamic,
              high-performance web projects. My experience spans several roles
              and industries — from <strong>government-scale platforms</strong> serving
              2M+ users to <strong>e-commerce solutions</strong> for small businesses.
            </p>
            <p className="about-sub">
              I specialise in <strong>web performance</strong>, ensuring every project is
              optimised for speed, security, and accessibility. By leveraging my
              experience with <strong>PHP, JavaScript, React</strong>, and large-scale CMS
              platforms, I transform complex requirements into seamless digital
              experiences.
            </p>

            {/* --- Contact Pills --- */}
            <div className="contact-pills mt-4">
              <a href={`mailto:${personalInfo.email}`} className="contact-pill">
                <i className="bx bx-envelope"></i>
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill"
              >
                <i className="bi bi-linkedin"></i>
                <span>/iurecastro</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-pill"
              >
                <i className="bi bi-github"></i>
                <span>/iurecastro</span>
              </a>
            </div>

            {/* --- CTA Buttons --- */}
            <div className="cta-buttons mt-4">
              <a href="#portfolio" className="btn btn-cta-primary">
                <i className="bx bx-briefcase me-2"></i>View Portfolio
              </a>
              <a href="#contact" className="btn btn-cta-outline">
                <i className="bx bx-mail-send me-2"></i>Get In Touch
              </a>
            </div>
          </Col>
        </Row>

        {/* ===== STATS CARDS ===== */}
        <Row className="stats-row mb-5">
          {aboutStats.map((stat, index) => (
            <Col lg={3} md={6} key={index} className="mb-4 mb-lg-0">
              <div className="stat-card">
                <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                  <i className={stat.icon}></i>
                </div>
                <div className="stat-info">
                  <h3 className="stat-value" style={{ color: stat.color }}>{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* ===== HIGHLIGHT CARDS ===== */}
        <Row className="mb-5">
          {aboutHighlights.map((item, index) => (
            <Col lg={3} md={6} key={index} className="mb-4">
              <div className="highlight-card">
                <i className={`bx ${item.icon.replace('bx ', '')}`}></i>
                <h5>{item.title}</h5>
                <p>{item.text}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* ===== SKILLS PILLS ===== */}
        <div className="skills-section">
          <h4 className="skills-title">
            <i className="bx bx-code-alt me-2"></i>Core Technologies
          </h4>
          <div className="skills-pills">
            {aboutSkills.map((skill, index) => (
              <span key={index} className="skill-pill">
                <i className={`${skill.icon} me-1`}></i>
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;
