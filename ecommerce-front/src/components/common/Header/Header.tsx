import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import HeaderLeftBar from "./HeaderLeftBar/HeaderLeftBar";
import styles from "./styles.module.css";
import { useAppSelector, useAppDispatch } from "@store/hooks";
import { authLogout } from "@store/auth/authSlice";
import { clearCart } from "@store/cart/cartSlice";
import { useEffect } from "react";
import { actGetWishlist } from "@store/wishlist/wishlistSlice";
const Header = () => {
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);

  // Load the current user's wishlist IDs whenever they are logged in.
  useEffect(() => {
    if (accessToken) {
      dispatch(actGetWishlist("ProductIds"));
    }
  }, [dispatch, accessToken]);
  return (
    <header className={styles.header}>
      <Navbar expand="lg" className={styles.navbar}>
        <Container className={styles.headerContainer}>
          {/* Brand Logo linking to '/' */}
          <Navbar.Brand as={NavLink} to="/" className={styles.brandLink}>
            <span className={styles.brandLogoBox}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.brandSvg}
              >
                <rect width="28" height="28" rx="8" fill="#111827" />
                <path
                  d="M7 8L14 20L21 8"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={styles.brandName}>Velora</span>
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className={styles.navToggle}
          />

          <Navbar.Collapse id="basic-navbar-nav" className={styles.navCollapse}>
            {/* Center Main Nav Links */}
            <Nav className={styles.mainNav}>
              <Nav.Link as={NavLink} to="/" end className={styles.navLink}>
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/categories" className={styles.navLink}>
                Categories
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about-us" className={styles.navLink}>
                About
              </Nav.Link>
            </Nav>
            {/* Right Side Actions */}
            <div className={styles.rightNavGroup}>
              <Nav className={styles.authNav}>
                {/* Show sign-in links to guests and account options to signed-in users. */}
                {!accessToken ? (
                  <>
                    <Nav.Link
                      as={NavLink}
                      to="/login"
                      className={styles.authLink}
                    >
                      Login
                    </Nav.Link>
                    <Nav.Link
                      as={NavLink}
                      to="/register"
                      className={styles.registerLink}
                    >
                      Register
                    </Nav.Link>
                  </>
                ) : (
                  <NavDropdown
                    title={`Welcome: ${user?.firstName} ${user?.lastName}`}
                    id="basic-nav-dropdown"
                    className={styles.accountDropdown}
                  >
                    <NavDropdown.Item as={NavLink} to="/profile" end>
                      Profile
                    </NavDropdown.Item>
                    <NavDropdown.Item as={NavLink} to="/profile/orders">
                      Orders
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    {/* Logging out clears the session and cart, then takes the user home. */}
                    <NavDropdown.Item
                      as={NavLink}
                      to="/"
                      onClick={() => {
                        dispatch(authLogout());
                        dispatch(clearCart());
                      }}
                    >
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                )}
              </Nav>

              <HeaderLeftBar />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
