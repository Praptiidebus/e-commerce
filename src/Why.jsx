import { useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import cafeBg from './assets/cafeImage4.jpg';
const Why = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const cards = [
    {
      id: 1,
      number: '01',
      title: 'Unique Local Flavors',
      text:
        "Cafe Yums can stand out by focusing on dishes that blend traditional Nepali ingredients with modern cafe culture. This highlights a commitment to local sourcing and offers a unique taste experience you won't find anywhere else.",
    },
    {
      id: 2,
      number: '02',
      title: 'Warm & Welcoming Vibes',
      text:
        'Position the cafe as a cozy, community-focused space. Mention that its the perfect spot for people to relax, work, or catch up with friends, making it more than just a place to eat—its a hub for connection.',
    },
    {
      id: 3,
      number: '03',
      title: 'Quality You Can Trust',
      text:
        'We use only the freshest, locally sourced ingredients and brew the richest organic coffee for an unforgettable taste.The menu could include high-energy foods and drinks, and the cafes story could be about fueling both body and soul for the journey ahead. ',
    },
  ];

  return (
   <div
  className="text-white"
  style={{
    backgroundImage: `linear-gradient(
      rgba(0, 0, 0, 0.7), 
      rgba(0, 0, 0, 0.7)
    ), url(${cafeBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    padding: '60px 20px',
    minHeight: '100vh',
  }}
>
      <Container>
        <div
  style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '3rem',
  }}
>
     <h2
  className="text-center mb-5 display-4 fw-semibold"
  style={{
    fontFamily: "'Playfair Display', serif",
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    borderBottom: '4px solid #fff9e6ff', 
    paddingBottom: '8px',
    justifyContent: 'center',
    margin: '0 auto',          
    width: 'fit-content',
  }}
>
  <i className="bi bi-cup-hot" style={{ color: '#ece5d0ff', fontSize: '2.2rem' }}></i>
  Why Choose Our Cafe
</h2>
</div>

        <Row>
          {cards.map((card, index) => (
            <Col
              key={card.id}
              xs={12}
              sm={12}
              md={6}
              lg={4}
              className="mb-4 d-flex align-items-stretch"
            >
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '30px',
                  width: '100%',
                  minHeight: '350px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Card
                  className="h-100 shadow d-flex"
                  style={{
                    backgroundColor: '#f7f3ee', // creamy off-white card bg
                    color: '#000', // dark text on light bg
                    height: '100%',
                    zIndex: 1,
                    transition: 'transform 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center', // vertically center content
                    alignItems: 'center', // horizontally center content
                    padding: '2rem',
                    textAlign: 'center',
                    borderRadius: '30px',
                  }}
                >
                  <h5 className="text-muted fw-bold">{card.number}</h5>
                  <Card.Title className="fw-bold fs-4">{card.title}</Card.Title>
                  <Card.Text>{card.text}</Card.Text>
                </Card>

                {/* Hover Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor:
                      hoveredIndex === index
                        ? 'rgba(217, 100, 74, 0.85)' // warm terracotta overlay
                        : 'transparent',
                    zIndex: 2,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    opacity: hoveredIndex === index ? 1 : 0,
                    transition: 'opacity 0.4s ease',
                    borderRadius: '30px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      backgroundColor:
                        hoveredIndex === index
                          ? 'rgba(18, 18, 18, 0.7)' // charcoal dark overlay for contrast
                          : 'transparent',
                      zIndex: 2,
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      opacity: hoveredIndex === index ? 1 : 0,
                      transition: 'opacity 0.4s ease',
                      borderRadius: '30px',
                    }}
                  >
                    <div className="text-center py-3" style={{ zIndex: 3 }}>
                      <Button
                        size="sm"
                        onClick={() => alert(`More about: ${card.title}`)}
                        style={{
                          backgroundColor: '#f2b705', // golden yellow button
                          color: '#000', // dark text on button
                          border: 'none',
                          borderRadius: '50px',
                          padding: '0.6rem 1.8rem',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 2px 5px rgba(242, 183, 5, 0.6)',
                          cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#c94f1d'; // burnt orange hover
                          e.currentTarget.style.boxShadow =
                            '0 4px 12px rgba(217, 100, 74, 0.8)';
                          e.currentTarget.style.transform = 'scale(1.05)';
                          e.currentTarget.style.color = '#fff';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#f2b705';
                          e.currentTarget.style.boxShadow =
                            '0 2px 5px rgba(242, 183, 5, 0.6)';
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.color = '#000';
                        }}
                      >
                        Learn More <i className="bi bi-arrow-right-square-fill"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Why;
