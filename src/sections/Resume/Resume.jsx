import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { aboutText, education, experience, volunteering, professionalCourses } from '../../utils/resumeData';
import Certifications from './Certifications';
import './Resume.css';

const Resume = () => {
  return (
    <section id="resume" className="resume section">
      <Container>
        <div className="section-title">
          <h2>Resume</h2>
          <p>My Professional Path</p>
        </div>

        {/* ===== ABOUT / SUMMARY ===== */}
        <Row className="mb-5">
          <Col lg={12}>
            <h3 className="resume-title">
              <i className="bx bx-user me-2"></i>Summary
            </h3>
            <div className="about-summary">
              <p className="lead">{aboutText.intro}</p>
              <p>{aboutText.expertise}</p>
              <p>{aboutText.background}</p>
              <p>{aboutText.current}</p>
              <div className="work-authorisation mt-3">
                <Badge bg="success" className="me-2">
                  <i className="bx bx-check-circle me-1"></i>
                  Legally authorised to work in the UK
                </Badge>
                <Badge bg="info" className="me-2">Open to full-time</Badge>
                <Badge bg="info" className="me-2">Contract</Badge>
                <Badge bg="info" className="me-2">Freelance</Badge>
                <Badge bg="info">Remote</Badge>
              </div>
            </div>
          </Col>
        </Row>

        <Row>
          {/* ===== LEFT COLUMN: Education, Certifications, Courses, Volunteering ===== */}
          <Col lg={6}>
            {/* Education */}
            <h3 className="resume-title">
              <i className="bx bx-graduation me-2" style={{ color: '#149ddd' }}></i>
              Education
            </h3>
            {education.map((edu) => (
              <div key={edu.id} className="resume-item">
                <h4>{edu.degree}</h4>
                <h5>{edu.year}</h5>
                <p>
                  <em>
                    <a href={edu.link} target="_blank" rel="noopener noreferrer">
                      {edu.institution}
                    </a>
                    {' '}&mdash; {edu.field}
                  </em>
                </p>
              </div>
            ))}

            {/* Certifications (componente separado) */}
            <Certifications />

            {/* Professional Courses */}
            <div className="courses-section mt-4">
              <h3 className="resume-title">
                <i className="bx bx-book-open me-2"></i>
                Professional Courses
              </h3>
              <div className="courses-list">
                {professionalCourses.map((course, index) => (
                  <div key={index} className="course-item">
                    <i className="bx bx-chevron-right me-2"></i>
                    <strong>{course.name}</strong>
                    <span className="text-muted ms-2"> — {course.institution}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteering */}
            <div className="volunteering-section mt-4">
              <h3 className="resume-title">
                <i className="bx bx-heart me-2"></i>
                Volunteering
              </h3>
              <div className="resume-item">
                <h4>{volunteering.role}</h4>
                <h5>{volunteering.period} · {volunteering.duration}</h5>
                <p>
                  <em>
                    <a href={volunteering.link} target="_blank" rel="noopener noreferrer">
                      {volunteering.organization}
                    </a>
                  </em>
                </p>
                <ul className="volunteering-highlights">
                  {volunteering.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Col>

          {/* ===== RIGHT COLUMN: Professional Experience ===== */}
          <Col lg={6}>
            <h3 className="resume-title">
              <i className="bx bx-briefcase me-2"></i>
              Professional Experience
            </h3>

            {experience.map((exp) => (
              <div key={exp.id} className="resume-item">
                <h4>{exp.position}</h4>
                <h5>
                  {exp.period}
                  <span className="duration-badge ms-2">{exp.duration}</span>
                </h5>
                <p className="company-info">
                  <strong>{exp.company}</strong>
                  {exp.type && <span className="text-muted"> · {exp.type}</span>}
                  <br />
                  <em className="text-muted">{exp.location}</em>
                </p>
                <p className="exp-description">{exp.description}</p>

                <ul className="exp-highlights">
                  {exp.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <div className="tech-tags mt-2">
                  {exp.technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      bg="light"
                      text="dark"
                      className="me-1 mb-1 tech-badge"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Resume;
