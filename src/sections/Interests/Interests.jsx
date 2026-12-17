import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { skills } from '../../utils/data';
import './Interests.css';

const Interests = () => {
  return (
    <section id="interests" className="interests section">
      <Container>
        <div className="section-title">
          <h2>Interests</h2>
          <p>Technologies I work with</p>
        </div>

        <Row>
          {skills.map((skill, index) => (
            <Col lg={3} md={4} className="mt-4" key={index}>
              <div className="icon-box">
                <i className={skill.icon} style={{ color: skill.color, fontSize: '48px' }}></i>
                <h3>{skill.name}</h3>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Interests;
