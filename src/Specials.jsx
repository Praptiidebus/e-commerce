import React, { useState, useEffect } from 'react';
import { Container, Row, Col, ListGroup, Image } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import Caramel from './assets/Special-1.jpg';
import Toast from './assets/Special-2.jpg';
import Smoothie from './assets/Special-3.jpg';
import Truffle from './assets/Special-4.jpg';
import Tiramisu from './assets/Special-5.jpg';
import BgImg from './assets/bgImg2.jpg'
const specials = [
  {
    id: 'special1',
    name: 'Caramel Cinnamon Latte',
    description:
      'A velvety blend of freshly brewed espresso, steamed milk, and rich caramel syrup, dusted with a hint of cinnamon for that perfect cozy kick. -Rs.180',
    image:
      Caramel,
  },
  {
    id: 'special2',
    name: 'Avocado Toast Deluxe',
    description:
      'Toasted artisan bread topped with smashed ripe avocado, cherry tomatoes, a sprinkle of feta cheese, chili flakes, and a drizzle of extra virgin olive oil. -Rs.240',
    image: Toast,
  },
  {
    id: 'special3',
    name: 'Berry Bliss Smoothie Bowl',
    description:
      'A refreshing blend of mixed berries, banana, and Greek yogurt, topped with granola, chia seeds, and a drizzle of honey — a perfect start to your day. -Rs.220',
    image: Smoothie,
  },
  {
    id: 'special4',
    name: 'Truffle Mushroom Panini',
    description:
      'Grilled panini stuffed with sautéed mushrooms, melted mozzarella, fresh arugula, and a touch of truffle oil for a savory delight. -Rs.260',
    image: Truffle,
  },
  {
    id: 'special5',
    name: 'Classic Tiramisu Latte',
    description:
      'Espresso mixed with steamed milk and a hint of cocoa, inspired by the classic Italian dessert — topped with whipped cream and cocoa powder. -Rs.190',
    image: Tiramisu,
  },
];

const Special = () => {
  const [activeSpecial, setActiveSpecial] = useState(specials[0]);

  const backgroundImage =
    BgImg;

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '60px',
        paddingBottom: '60px',
        fontFamily: `'Roboto', sans-serif`,
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          zIndex: 1,
        }}
      />

      <Container style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h6
            style={{
              color: '#cbb279',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Specials
          </h6>
          <h2
            style={{
              fontFamily: `'Playfair Display', serif`,
              fontWeight: '700',
              fontSize: '2.8rem',
              color: '#fff',
            }}
          >
            Check Our Specials
          </h2>
        </div>

        <Row>
          {/* Left Menu List */}
          <Col xs={12} md={4}>
            <ListGroup variant="flush">
              {specials.map((item) => (
                <ListGroup.Item
                  key={item.id}
                  onClick={() => setActiveSpecial(item)}
                  style={{
                    cursor: 'pointer',
                    backgroundColor:
                      item.id === activeSpecial.id
                        ? 'rgba(255, 215, 100, 0.25)'
                        : 'transparent',
                    color:
                      item.id === activeSpecial.id ? '#fff' : '#ccc',
                    fontWeight: item.id === activeSpecial.id ? '700' : '500',
                    border: 'none',
                    padding: '20px',
                    borderLeft:
                      item.id === activeSpecial.id
                        ? '4px solid #e3b04b'
                        : '',
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  {item.name}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>

          {/* Right Side: Text + Image */}
          <Col xs={12} md={8}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpecial.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Row>
                  {/* Text */}
                  <Col xs={12} lg={7}>
                    <h3
                      style={{
                        fontFamily: `'Playfair Display', serif`,
                        fontSize: '1.8rem',
                        color: '#fff',
                        fontWeight: '700',
                      }}
                    >
                      {activeSpecial.name}
                    </h3>
                    <p
                      style={{
                        fontSize: '1.1rem',
                        fontStyle: 'italic',
                        color: '#ddd',
                        marginBottom: '20px',
                        maxWidth: '100%',
                      }}
                    >
                      {activeSpecial.description}
                    </p>
                  </Col>

                  {/* Image */}
                  <Col xs={12} lg={5}>
                    <Image
                      src={activeSpecial.image}
                      fluid
                      rounded
                      style={{
                        maxHeight: '250px',
                        objectFit: 'cover',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
                        marginTop: '15px',
                      }}
                    />
                  </Col>
                </Row>
              </motion.div>
            </AnimatePresence>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Special;
