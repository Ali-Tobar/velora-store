import { Col, ListGroup, Row } from "react-bootstrap";
import { NavLink, Outlet } from "react-router-dom";

// Keep account and order pages under one shared profile navigation.
const ProfileLayout = () => {
  return (
    <Row className="g-4">
      <Col md={3}>
        <ListGroup>
          {/* Match the index route exactly so Orders does not activate this link. */}
          <ListGroup.Item as={NavLink} to="" end action>
            Account Info
          </ListGroup.Item>
          <ListGroup.Item as={NavLink} to="orders" action>
            Orders
          </ListGroup.Item>
        </ListGroup>
      </Col>
      <Col md={9}>
        {/* Render the selected profile page in the content column. */}
        <Outlet />
      </Col>
    </Row>
  );
};

export default ProfileLayout;
