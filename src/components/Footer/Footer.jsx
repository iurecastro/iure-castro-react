import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { personalInfo } from '../../utils/data';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <div className="copyright">
              &copy; {currentYear} <strong><span>{personalInfo.name}</span></strong>. 
              All Rights Reserved
            </div>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="credits">
              Designed by <a href="https://iure.uk" target="_blank" rel="noopener noreferrer">Iure Castro</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
