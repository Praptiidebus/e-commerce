import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Herobg from './assets/herobg.jpg';
import cappuccinoImg from './assets/Menu-coffee.jpg';
import icedLatteImg from './assets/Menu-latte.jpg';
import mochaImg from './assets/Menu-mocha.jpg';
import espressoImg from './assets/Menu-espresso.jpg';
import croissantImg from './assets/Menu-croissant.jpg';
import muffinImg from './assets/Menu-muffin.jpg';
const menuItems = [
  {
    name: 'Cappuccino',
    description: 'A warm and creamy classic Italian coffee.',
    price: 'Rs. 450',
   image: cappuccinoImg
  },
  {
    name: 'Iced Latte',
    description: 'Chilled espresso with milk and ice.',
    price: 'Rs.500',
    image: icedLatteImg
  },
  {
    name: 'Mocha',
    description: 'Chocolate flavored coffee for sweet lovers.',
    price: 'Rs.380',
    image: mochaImg
  },
  {
    name: 'Espresso',
    description: 'Strong and bold shot of pure energy.',
    price: 'Rs.200',
    image: espressoImg
  },
  {
    name: 'Croissant',
    description: 'Freshly baked buttery croissant.',
    price: 'Rs.100',
    image: croissantImg
  },
  {
    name: 'Blueberry Muffin',
    description: 'Soft muffin loaded with juicy blueberries.',
    price: 'Rs.300',
    image: muffinImg
  }
];

const Menu = () => {
  const backgroundImage = Herobg;

  // Load Google Fonts dynamically
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto:wght@500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        paddingTop: '60px',
        paddingBottom: '60px',
        position: 'relative',
        zIndex: 1
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 2
        }}
      />

      {/* Main Content */}
      <Container style={{ position: 'relative', zIndex: 3 }}>
        <motion.h2
          className="text-center text-white mb-5"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: `'Playfair Display', serif`,
            fontWeight: '700',
            textDecoration: 'underline',
            fontSize: '3rem'
          }}
        >
          Our Menu
        </motion.h2>

        <Row xs={1} sm={2} md={3} className="g-4">
          {menuItems.map((item, index) => (
            <Col key={index}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="shadow-sm">
                  <Card.Img variant="top" src={item.image} />
                  <Card.Body>
                    <Card.Title
                      style={{
                        fontFamily: `'Roboto', sans-serif`,
                        fontWeight: '500',
                        fontSize: '1.25rem'
                      }}
                    >
                      {item.name}
                    </Card.Title>
                    <Card.Text style={{ fontStyle: 'italic' }}>
                      {item.description}
                    </Card.Text>
                    <h5>{item.price}</h5>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Menu;
