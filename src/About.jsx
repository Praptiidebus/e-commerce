import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import cafeImage2 from './assets/cafeImage2.jpg';
import cafeImage1 from './assets/cafeImage1.jpg';
import 'bootstrap-icons/font/bootstrap-icons.css';

const About = () => {
  const backgroundImage =
    cafeImage2
  const sectionStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    width: '100%',
    minHeight: '100vh',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.71)',
    zIndex: 1,
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    padding: '2rem',
    width: '100%',
  };

  const headingStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  };

  const textStyle = {
    fontSize: '1.2rem',
    lineHeight: '1.6',
  };

  const imageWrapperStyle = {
    overflow: 'hidden',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
  };

  const imageStyle = {
    width: '100%',
    height: 'auto',
    transition: 'transform 0.3s ease',
  };

  // Zoom effect with React state and hover handlers
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div style={sectionStyle}>
      <div style={overlayStyle}></div>
      <Container style={contentStyle}>
        <Row className="align-items-center">
          <Col md={6} style={{ marginBottom: '2rem' }}>
            <h1 style={headingStyle}>About Cafe Yums</h1>
            <p style={textStyle}>
              Welcome to Cafe Yums – where every bite tells a story. Born from a passion for fresh flavors
              and cozy vibes, our cafe blends tradition with creativity. Whether you're here for a warm
              morning brew or a late-night dessert, we’re all about making you feel at home. Come hungry,
              leave happy!
            </p>
          <Button
  as={NavLink}
  to="/menu"
  variant="light"
  size="lg"
  style={{
    backgroundColor: '#fff',
    color: '#000',
    border: 'none',
    padding: '0.75rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    borderRadius: '30px',
    transition: 'all 0.3s ease',
    marginTop: '1.5rem',
    cursor: 'pointer',
    textDecoration: 'none',
  }}
  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
  onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
>
  View Menu  <i class="bi bi-clipboard-minus"></i>
</Button>

          </Col>
          <Col md={6}>
            <div
              style={imageWrapperStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img
               src={cafeImage1}
               alt="Cafe Interior"
                style={{
                  ...imageStyle,
                  transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
