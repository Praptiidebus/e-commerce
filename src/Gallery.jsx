import React, { useState } from 'react';
import { Container, Row, Col, Image, Modal } from 'react-bootstrap';
import Gallery1 from './assets/Gallery-1.jpg';
import Gallery2 from './assets/Gallery-2.jpg';
import Gallery3 from './assets/Gallery-3.jpg';
import Gallery4 from './assets/Gallery-4.jpg';
import Gallery5 from './assets/Gallery-5.jpg';
import Gallery6 from './assets/Gallery-6.jpg';
import Gallery7 from './assets/Gallery-7.jpg';
import Gallery8 from './assets/Gallery-8.jpg';
import Gallery9 from './assets/Menu-muffin.jpg';
import Gallery10 from './assets/Special-4.jpg';
import Gallery11 from './assets/Menu-espresso.jpg';
import Gallery12 from './assets/Special-1.jpg';

const images = [
  Gallery1,
  Gallery2,
  Gallery3,
  Gallery4,
  Gallery5,
  Gallery6,
  Gallery7,
  Gallery8,
  Gallery9,
  Gallery10,
  Gallery11,
  Gallery12,
];

const Gallery = () => {
  const [show, setShow] = useState(false);
  const [activeImg, setActiveImg] = useState('');

  const handleShow = (img) => {
    setActiveImg(img);
    setShow(true);
  };

  const handleClose = () => setShow(false);

  return (
    <Container className="py-5">
      <h2
  className="text-center mb-4"
  style={{
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 600,
    fontSize: '2.5rem',
    textDecoration: 'underline',
    textUnderlineOffset: '6px', 
  }}
>
  Our Gallery
</h2>
      <Row>
        {images.map((src, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <div
              onClick={() => handleShow(src)}
              style={{
                cursor: 'pointer',
                overflow: 'hidden',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s',
              }}
            >
              <Image
                src={src}
                alt={`Gallery ${index + 1}`}
                fluid
                style={{
                  height: '250px',
                  width: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s',
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          </Col>
        ))}
      </Row>

      {/* Modal Popup */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Body className="p-0">
          <Image src={activeImg} alt="Popup" fluid style={{ width: '100%' }} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Gallery;
