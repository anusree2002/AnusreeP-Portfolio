import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { IoHomeOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { GrProjects } from "react-icons/gr";
import { MdOutlineWorkHistory } from "react-icons/md";
import { MdWorkspacePremium } from "react-icons/md";
import { FaUserGraduate } from "react-icons/fa";
import { IoDocumentAttachOutline } from "react-icons/io5";
import { LuContactRound } from "react-icons/lu";
import { Link } from 'react-router-dom';


function Header() {
    
  return (
    <>
      <Navbar  expand="lg" sticky="top"
  style={{
    backgroundColor: "#0a001698", // 50% transparent
    backdropFilter: "blur(10px)",          // blur effect
    WebkitBackdropFilter: "blur(10px)",    // Safari support
  }}>
<Container>
  <Navbar.Brand 
    href="" 
    className='home' 
    style={{ color: 'white', fontSize: '30px', fontWeight:'bolder'}}>
    A.P
  </Navbar.Brand>
  <Navbar.Toggle aria-controls="basic-navbar-nav" />
  <Navbar.Collapse id="basic-navbar-nav">
    
    <Nav className="ms-auto">

  <Link to="/" className="nav-text nav-link">
    Home
  </Link>

  <Link to="/about" className="nav-text nav-link">
    About
  </Link>

  <Link to="/projects" className="nav-text nav-link">
    Projects
  </Link>

  <Link to="/experience" className="nav-text nav-link">
    Experience
  </Link>

  <Link to="/education" className="nav-text nav-link">
    Education
  </Link>

  <Link to="/contact" className="nav-text nav-link">
    Contact
  </Link>
  </Nav>

  </Navbar.Collapse>
</Container>

    </Navbar>
    </>
  )
}

export default Header
