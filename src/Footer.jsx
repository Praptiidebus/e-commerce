import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-white text-dark pt-5 pb-4 border-top mt-auto">
      <Container>
        <Row className="gy-4">
          {/* Cafe Info */}
          <Col xs={12} md={6} lg={3}>
            <h5 className="fw-bold">Cafe Yums</h5>
            <p className="mb-1">Jhamsikhel Road</p>
            <p className="mb-1">Lalitpur 44600, Nepal</p>
            <p className="mb-1">Bhaktapur, Nepal</p>
            <p className="mb-1">
              <strong>Phone:</strong><br />
              Jhamsikhel: 9848332981<br />
              Bhaktapur: 01-6675441
            </p>
            <p className="mb-1"><strong>Email:</strong> cafeyums@wlink.com.np</p>
            <div className="d-flex gap-2 mt-3">
              <Button variant="outline-secondary" size="sm" className="rounded-circle"><i class="bi bi-whatsapp"></i></Button>
              <Button variant="outline-secondary" size="sm" className="rounded-circle"><i class="bi bi-instagram"></i> </Button>
              <Button variant="outline-secondary" size="sm" className="rounded-circle"> <i class="bi bi-facebook"></i></Button>
            </div>
          </Col>

          {/* Useful Links */}
          <Col xs={6} md={6} lg={3}>
            <h6 className="fw-bold">Useful Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none text-dark">Home</a></li>
              <li><a href="/about" className="text-decoration-none text-dark">About Us</a></li>
              <li><a href="/menu" className="text-decoration-none text-dark">Services</a></li>
              <li><a href="/terms" className="text-decoration-none text-dark">Terms of Service</a></li>
              <li><a href="/privacy" className="text-decoration-none text-dark">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Our Services */}
          <Col xs={6} md={6} lg={3}>
            <h6 className="fw-bold">Our Services</h6>
            <ul className="list-unstyled">
              <li>Fresh, Quality Food</li>
              <li>Cozy & Welcoming Ambience</li>
              <li>Takeaway & Delivery</li>
              <li>Event Catering</li>
            </ul>
          </Col>

          {/* Newsletter */}
          <Col xs={12} md={6} lg={3}>
            <h6 className="fw-bold">Our Newsletter</h6>
            <p>Subscribe to our newsletter and receive the latest news about our offers and services!</p>
            <Form className="d-flex">
              <Form.Control
                type="email"
                placeholder="Your email"
                className="me-2 border rounded-0"
              />
              <Button variant="dark" className="rounded-0 fw-semibold text-white">Subscribe</Button>
            </Form>
          </Col>
        </Row>

        <hr className="mt-5" />
        <div className="text-center">
          <small>© {new Date().getFullYear()} <strong>Cafe Yums</strong> All Rights Reserved</small>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
