import React, { useState, useRef } from 'react';
import { Container, Row, Col, Form, Button, Toast, ToastContainer } from 'react-bootstrap';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastVariant, setToastVariant] = useState('success');
  const [toastMessage, setToastMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulação de envio — substitui pela tua API real
    try {
      // Exemplo: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
      await new Promise(resolve => setTimeout(resolve, 1500));

      setToastVariant('success');
      setToastMessage('Message sent successfully! I will get back to you soon.');
      setShowToast(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      formRef.current?.reset();
    } catch (error) {
      setToastVariant('danger');
      setToastMessage('Something went wrong. Please try again.');
      setShowToast(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: 'bx bx-envelope',
      title: 'Email Me',
      value: 'contact@iure.uk',
      link: 'mailto:contact@iure.uk',
      color: '#149ddd'
    },
    {
      icon: 'bx bx-map',
      title: 'Location',
      value: 'London, United Kingdom',
      link: null,
      color: '#28a745'
    },
    {
      icon: 'bi bi-linkedin',
      title: 'LinkedIn',
      value: '/in/iurecastro',
      link: 'https://www.linkedin.com/in/iurecastro/',
      color: '#0a66c2'
    },
    {
      icon: 'bi bi-github',
      title: 'GitHub',
      value: '/iurecastro',
      link: 'https://github.com/iurecastro',
      color: '#333'
    }
  ];

  return (
    <section id="contact" className="contact section">
      <Container>
        {/* ===== SECTION TITLE ===== */}
        <div className="section-title">
          <h2>Contact</h2>
          <p>Let's work together</p>
        </div>

        <Row className="mt-4">
          {/* ===== LEFT COLUMN: Info Cards ===== */}
          <Col lg={5} className="mb-4 mb-lg-0">
            <div className="contact-info-wrapper">
              <h3 className="contact-heading">Get In Touch</h3>
              <p className="contact-subtext">
                I'm currently available for freelance work, full-time positions,
                and exciting projects. Feel free to reach out!
              </p>

              {/* --- Info Cards --- */}
              <div className="info-cards">
                {contactInfo.map((item, index) => (
                  <div key={index} className="info-card">
                    <div className="info-icon" style={{ background: `${item.color}15`, color: item.color }}>
                      <i className={item.icon}></i>
                    </div>
                    <div className="info-content">
                      <h5>{item.title}</h5>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer">
                          {item.value}
                        </a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* --- Availability Badge --- */}
              <div className="availability-badge">
                <span className="pulse-dot"></span>
                <span>Available for new projects</span>
              </div>
            </div>

            {/* --- Map --- */}
         
          </Col>

          {/* ===== RIGHT COLUMN: Form ===== */}
          <Col lg={7}>
            <div className="contact-form-wrapper">
              <h3 className="contact-heading">Send Me a Message</h3>
              <p className="contact-subtext">
                Fill out the form below and I'll respond as soon as possible.
              </p>

              <Form ref={formRef} onSubmit={handleSubmit} className="contact-form">
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formName">
                      <Form.Label>
                        <i className="bx bx-user me-1"></i>Your Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3" controlId="formEmail">
                      <Form.Label>
                        <i className="bx bx-envelope me-1"></i>Your Email
                      </Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>


                <Form.Group className="mb-3" controlId="formSubject">
                  <Form.Label>
                    <i className="bx bx-message-square me-1"></i>Subject
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label>
                    <i className="bx bx-chat me-1"></i>Message
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Button
                  type="submit"
                  variant="primary"
                  className="btn-send"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="bx bx-send me-2"></i>Send Message
                    </>
                  )}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>

           <div className="map-wrapper mt-4">
              <div className="map-overlay-card">
                <i className="bx bx-map-pin"></i>
                <div>
                  <strong>Iure Castro</strong>
                  <p>London, UK</p>
                </div>
              </div>
              <iframe
                title="Location - London, UK"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.47339872136!2d-0.24168159999999998!3d51.5285582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21ab75%3A0xd9ff1d1b1a5e3f76!2sLondon%2C%20UK!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
      </Container>

      {/* ===== Toast Notification ===== */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={4000}
          autohide
          bg={toastVariant}
        >
          <Toast.Body className="text-white d-flex align-items-center">
            <i className={`bx ${toastVariant === 'success' ? 'bx-check-circle' : 'bx-error'} me-2 fs-5`}></i>
            {toastMessage}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </section>
  );
};

export default Contact;
