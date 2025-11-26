import React, { useState } from 'react';
import { Container, Row, Col, Button, Modal } from 'react-bootstrap';
import heroImg from './assets/hero.jpg';
import { NavLink } from 'react-router-dom';

const Home = () => {
  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const sectionStyle = {
    backgroundImage: `url(${heroImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    color: '#fff',
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  };

  const overlayStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 1
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    paddingTop: '4rem',
    paddingBottom: '4rem'
  };

  const videoButtonStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    border: '2px solid white',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    fontSize: '2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };
  return (
    <>
      <div style={sectionStyle}>
        <div style={overlayStyle}></div>
        <Container style={contentStyle}>
          <Row className="align-items-center text-center text-md-start g-3">
            <Col xs={12} md={6} className="mb-4 mt-4 mb-md-0">
              <h1 className="display-5 fw-medium">Fresh Flavors, Happy Souls.</h1>
              <p className="lead fw-light fs-5"> Handcrafted coffee, savory pastries, and meals made with love. Every bite tells a story.</p>
           <NavLink to="/contact" style={{ textDecoration: 'none' }}>
  <Button variant="light" size="md" className="fw-medium my-2">
    Book a Table <i className="bi bi-arrow-right-circle"></i>
  </Button>
</NavLink>

            </Col>
            <Col xs={12} md={6} className="text-center">
              <div
                style={videoButtonStyle}
                onClick={handleShow}
                role="button"
              >
                &#9658;
              </div>
              <p className="mt-2">Watch Our Story</p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Video Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Our Story</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: 0 }}>
          <div className="ratio ratio-16x9">
            <iframe
               src="https://www.youtube-nocookie.com/embed/aTC_RNYtEb0"
              title="Restaurant Story Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Home;
