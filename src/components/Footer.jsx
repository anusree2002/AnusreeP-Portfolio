import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <div style={styles.footer}>
      <Container>
        <Row className="text-center text-md-start align-items-center">
          
          {/* Left */}
          <Col md={4} className="mb-2 mb-md-0">
            <p style={styles.text}>Designed and Developed by Anusree P</p>
          </Col>
          
          {/* Center */}
          <Col md={4} className="mb-2 mb-md-0 text-center">
            <p style={styles.text}>Copyright © {year} AP</p>
          </Col>

          {/* Right */}
          <Col md={4} className="text-md-end text-center">
            <a href="https://github.com/anusree2002" style={styles.icon}><FaGithub /></a>
            <a href="https://www.linkedin.com/in/anusreepushpan/" style={styles.icon}><FaLinkedin /></a>
            <a href="https://www.instagram.com/a_nusree_e?igsh=emk1NmN0ZXAxazYz&utm_source=qr" style={styles.icon}><FaInstagram /></a>
          </Col>

        </Row>
      </Container>
    </div>
  );
}

const styles = {
  footer: {
    backgroundColor: "#0a001694",
    padding: "15px 0",
    width: "100%",
  },
  text: {
    color: "white",
    margin: 0,
    fontSize: "14px",
  },
  icon: {
    color: "white",
    fontSize: "18px",
    marginLeft: "12px",
  }
};

export default Footer;
