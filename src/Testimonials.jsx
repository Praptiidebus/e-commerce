import React, { useEffect } from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';
import { motion } from 'framer-motion';
import Test1 from './assets/Test-1.jpg';
import Test2 from './assets/Test-2.jpg';
import Test3 from './assets/Test-3.jpg';
import Test4 from './assets/Test-4.jpg';
import Test5 from './assets/Test-5.jpg';
import Test6 from './assets/Test-6.jpg';
import bgImage from './assets/cafeImage3.jpg';
const testimonials = [
  {
    name: 'Manogya Niraula',
    quote:
      'The Caramel Cinnamon Latte is pure magic — perfectly balanced and comforting every time!',
    avatar: Test1,
  },
  {
    name: 'Saurav Biswokarma',
    quote:
      'Avocado Toast Deluxe is hands down the best I’ve ever had. Fresh, creamy, and filling!',
    avatar: Test2,
  },
  {
    name: 'Sofia Patel',
    quote:
      'Berry Bliss Smoothie Bowl is my go-to breakfast. So fresh and bursting with flavor.',
    avatar: Test3,
  },
  {
    name: 'Lata Karki',
    quote:
      'The Truffle Mushroom Panini is an incredible twist — savory and delicious!',
    avatar: Test4,
  },
  {
    name: 'Prince Dekauda',
    quote:
      'Classic Tiramisu Latte has become my favorite treat — rich, smooth, and perfectly sweet.',
    avatar: Test5,
  },
  {
    name: 'Amrit Gurung',
    quote:
      'The croissants are flaky perfection, and the espresso shots always hit the spot!',
    avatar: Test6 ,
  },
];

const Testimonial = () => {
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
       backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        position: 'relative',
        paddingTop: '60px',
        paddingBottom: '60px',
        fontFamily: `'Roboto', sans-serif`,
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.75)',
          zIndex: 1,
        }}
      />

      <Container style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h6
            style={{
              color: '#cbb279',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Testimonials
          </h6>
          <h2
            style={{
              fontFamily: `'Playfair Display', serif`,
              fontWeight: '700',
              fontSize: '2.8rem',
              color: '#fff',
            }}
          >
            What Our Customers Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <Row>
          {testimonials.map((testimonial, index) => (
            <Col xs={12} md={6} key={index} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: 'none',
                    padding: '20px',
                    color: '#fff',
                    borderRadius: '12px',
                    backdropFilter: 'blur(4px)',
                    minHeight: '200px',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '15px',
                    }}
                  >
                    <Image
                      src={testimonial.avatar}
                      roundedCircle
                      width={50}
                      height={50}
                      style={{
                        objectFit: 'cover',
                        marginRight: '15px',
                        border: '2px solid #e3b04b',
                      }}
                    />
                    <h5
                      style={{
                        margin: 0,
                        fontFamily: `'Playfair Display', serif`,
                      }}
                    >
                      {testimonial.name}
                    </h5>
                  </div>
                  <p style={{ fontStyle: 'italic', fontSize: '1.05rem' }}>
                    "{testimonial.quote}"
                  </p>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Testimonial;
