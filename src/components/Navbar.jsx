import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import "./Navbar.css";

function CustomNavbar() {
  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Container>

        {/* Logo */}
        <Navbar.Brand href="#" className="logo">
          🚀 MyCourses
        </Navbar.Brand>

        {/* Mobile toggle */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          {/* Links */}
          <Nav className="ms-auto align-items-center gap-3">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">Courses</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>

            {/* Button */}
            <Button className="nav-btn">
              Get Started
            </Button>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;