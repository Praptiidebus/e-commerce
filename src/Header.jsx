import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';
function Header() {
  return (
    <Navbar expand="lg" bg="light" data-bs-theme="light" className="py-3 shadow-sm sticky-top">
      <Container fluid>
       <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-4 ms-3">
  Cafe Yums
</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0 fw-medium g-3 ps-3"
            navbarScroll
          >
           <Nav.Link as={NavLink} to="/"><i class="bi bi-house-door"></i> Home</Nav.Link>
          <Nav.Link as={NavLink} to="/about"><i class="bi bi-info-circle"></i> About</Nav.Link>
          <Nav.Link as={NavLink} to="/why"><i class="bi bi-check-circle"></i> Why Us</Nav.Link>
          <Nav.Link as={NavLink} to="/menu"><i class="bi bi-clipboard-minus"></i> Menu</Nav.Link>
          <Nav.Link as={NavLink} to="/specials"><i class="bi bi-bookmark-check"></i> Specials</Nav.Link>
            <Nav.Link as={NavLink} to="/testimonials"><i class="bi bi-award"></i> Testimonials</Nav.Link>
            <Nav.Link as={NavLink} to="/gallery"><i class="bi bi-camera"></i> Gallery</Nav.Link>
            <Nav.Link as={NavLink} to="/contact"><i class="bi bi-telephone"></i> Contact</Nav.Link>
           </Nav>
          {/* Search - collapses nicely on small screens */}
            <div className="g-3"><i class="bi bi-whatsapp pe-2"></i> | <i class="bi bi-instagram pe-2"></i> | <i class="bi bi-facebook pe-4"></i></div>
          <Nav.Link as={NavLink} to="/contact"><Button variant="outline-dark" size="md" className="fw-medium pe-3 me-3">Book a Table <i class="bi bi-arrow-right-circle"></i></Button></Nav.Link>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
