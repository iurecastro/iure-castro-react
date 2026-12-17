import React, { useState } from 'react';
import { Container, Row, Col, Badge, Card, Accordion } from 'react-bootstrap';
import { certifications } from '../../utils/resumeData';
import './Resume.css';

const Certifications = () => {
  const [expanded, setExpanded] = useState(null);

  const categories = [
    {
      id: 'linux-foundation',
      title: 'The Linux Foundation',
      icon: 'bx bxl-linux',
      color: '#e96228',
      items: certifications.filter(c => c.category === 'linux-foundation')
    },
    {
      id: 'uk-qualification',
      title: 'UK Professional Qualifications',
      icon: 'bx bx-certification',
      color: '#149ddd',
      items: certifications.filter(c => c.category === 'uk-qualification')
    },
    {
      id: 'english',
      title: 'English Language (ESOL)',
      icon: 'bx bx-globe',
      color: '#28a745',
      items: certifications.filter(c => c.category === 'english')
    },
    {
      id: 'pm-it',
      title: 'Project Management & IT',
      icon: 'bx bx-briefcase',
      color: '#6f42c1',
      items: certifications.filter(c => c.category === 'pm-it')
    }
  ];

  return (
    <div className="certifications-section">
      <h3 className="resume-title">
        <i className="bx bx-award me-2"></i>
        Licenses & Certifications
      </h3>

      <Accordion alwaysOpen>
        {categories.map((cat) => (
          <Accordion.Item eventKey={cat.id} key={cat.id}>
            <Accordion.Header>
              <div className="cert-category-header">
                <i className={`${cat.icon} me-2`} style={{ color: cat.color, fontSize: '22px' }}></i>
                <span>{cat.title}</span>
                <Badge bg="secondary" className="ms-2">{cat.items.length}</Badge>
              </div>
            </Accordion.Header>
            <Accordion.Body>
              <div className="cert-list">
                {cat.items.map((cert) => (
                  <div key={cert.id} className="cert-item">
                    <div className="cert-item-header">
                      <strong>{cert.name}</strong>
                    </div>
                    <div className="cert-item-meta">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-date">
                        Issued {cert.issued}
                        {cert.expires && ` · Expires ${cert.expires}`}
                      </span>
                      {cert.credentialId && (
                        <span className="cert-id">ID: {cert.credentialId}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
};

export default Certifications;
