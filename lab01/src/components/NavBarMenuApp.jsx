import { Navbar, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
function NavBarMenuApp() {
  return (
    <Navbar bg="light" expand="lg">
      <Navbar.Brand href="#">Frameworki frontendowe</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/home">
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab01">
            Laboratorium 1
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab02">
            Laboratorium 2
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab3">
            Laboratorium 3
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab4">
            Laboratorium 4
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab5">
            Laboratorium 5
          </Nav.Link>
          <Nav.Link as={NavLink} to="/lab4/add">
            Dodaj osobę
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}
export default NavBarMenuApp;
