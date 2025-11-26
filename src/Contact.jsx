import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    people: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can log or store the data silently here
    console.log("Form data (not shown to user):", formData);

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      people: "",
      message: "",
    });
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#000", color: "#fff", padding: "50px 0" }}>
      <Container>
        <Row>
          {/* Left Info Section */}
          <Col md={5} style={{ marginBottom: "30px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "25px" }}>
              <FaMapMarkerAlt style={{ fontSize: "24px", marginRight: "15px", color: "#fff" }} />
              <div>
                <h5 style={{ margin: 0 }}>Location</h5>
                <p style={{ marginBottom: "5px" }}>Jhamsikhel Road, Lalitpur 44600, Nepal</p>
                <p>Bhaktapur, Nepal</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "25px" }}>
              <FaClock style={{ fontSize: "24px", marginRight: "15px", color: "#fff" }} />
              <div>
                <h5 style={{ margin: 0 }}>Open Hours</h5>
                <p>Monday - Sunday: 07:00 AM - 09:00 PM</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "25px" }}>
              <FaPhoneAlt style={{ fontSize: "24px", marginRight: "15px", color: "#fff" }} />
              <div>
                <h5 style={{ margin: 0 }}>Call Us</h5>
                <p style={{ marginBottom: "5px" }}>Jhamsikhel: 9848332981</p>
                <p>Bhaktapur: 01-6675441</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "flex-start" }}>
              <FaEnvelope style={{ fontSize: "24px", marginRight: "15px", color: "#fff" }} />
              <div>
                <h5 style={{ margin: 0 }}>Email Us</h5>
                <p>cafeyums@wlink.com.np</p>
              </div>
            </div>
          </Col>

          {/* Right Booking Form */}
          <Col md={7}>
            <h4 style={{ marginBottom: "25px", color: "#fff" }}>Book a Table</h4>

            {submitted && (
              <Alert variant="success" onClose={() => setSubmitted(false)} dismissible>
                Your booking has been submitted successfully!
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                   <Form.Control
  type="text"
  name="name"
  placeholder="Your Name"
  value={formData.name}
  onChange={handleChange}
  style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
  required
/>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Control
                  type="number"
                  name="people"
                  placeholder="Number of People"
                  value={formData.people}
                  onChange={handleChange}
                  style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="message"
                  placeholder="Special Requests"
                  value={formData.message}
                  onChange={handleChange}
                  style={{ backgroundColor: "#111", color: "#fff", border: "1px solid #444" }}
                />
              </Form.Group>

              <Button variant="light" type="submit">
                Book Now
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
      <style>
  {`
    input::placeholder,
    textarea::placeholder {
      color: #ccc !important;
    }
  `}
</style>
    </div>
  );
};

export default Contact;
