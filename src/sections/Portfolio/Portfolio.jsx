import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Modal, Image, Badge } from 'react-bootstrap';
import { portfolioItems } from '../../utils/data';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Lista de categorias para os botões de filtro
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'portals', label: 'Portals' },
    { id: 'websites', label: 'Web sites' },
    { id: 'ecommerce', label: 'Ecommerce' },
    { id: 'prototype', label: 'Prototype' },
    { id: 'intranet', label: 'Intranet' }
  ];

  // Lógica de filtragem
  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  // Abrir modal
  const handleOpenModal = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const getPortfolioImg = (imageName) => {
    return new URL(`../../assets/img/portfolio/${imageName}`, import.meta.url).href;
    };

  return (
    <section id="portfolio" className="portfolio section">
      <Container>
        <div className="section-title">
          <h2>Portfolio</h2>
          <p>My Works</p>
        </div>

        {/* Botões de Filtro */}
        <Row className="mb-5">
          <Col className="d-flex justify-content-center flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={filter === cat.id ? 'primary' : 'outline-primary'}
                onClick={() => setFilter(cat.id)}
                className="filter-btn"
                size="sm"
              >
                {cat.label}
              </Button>
            ))}
          </Col>
        </Row>

        {/* Grelha de Projetos */}
        <Row>
          {filteredItems.map((item) => (
            <Col lg={4} md={6} key={item.id} className="mb-4">
              <Card className="portfolio-item h-100 border-0 shadow-sm">
                <div className="img-wrapper">
                  <Card.Img 
                    variant="top" 
                    src={getPortfolioImg(item.image)} 
                    alt={item.title}
                    className="portfolio-img"
                  />
                  <div className="overlay">
                    <Button 
                      variant="light" 
                      size="sm"
                      onClick={() => handleOpenModal(item)}
                    >
                      <i className="bx bx-plus me-1"></i> Details
                    </Button>
                  </div>
                </div>
                
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-5 fw-bold">{item.title}</Card.Title>
                  <Badge bg="secondary" className="align-self-start mb-2">
                    {item.category}
                  </Badge>
                  
                  {item.link && (
                    <a 
                      href={item.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-auto text-decoration-none"
                    >
                      <i className="bx bx-link-external me-1"></i> Visit Site
                    </a>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Modal de Detalhes */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedItem?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {selectedItem && (
            <>
              <Image 
                src={getPortfolioImg(selectedItem.fullImage || selectedItem.image)} 
                fluid 
                className="mb-4 rounded"
                alt={selectedItem.title}
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
              <p className="text-start">{selectedItem.description}</p>
              {selectedItem.link && (
                <a 
                  href={selectedItem.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-3"
                >
                  View Live Project
                </a>
              )}
            </>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default Portfolio;
