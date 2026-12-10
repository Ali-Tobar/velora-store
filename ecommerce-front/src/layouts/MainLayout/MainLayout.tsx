import { Outlet, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Header, Footer } from "@components/common";
import styles from "./styles.module.css";
const { container, wrapper } = styles;

const HIDE_FOOTER_PREFIXES = [
  "/profile",
  "/cart",
  "/wishlist",
  "/register",
  "/login",
];

const MainLayout = () => {
  const { pathname } = useLocation();
  const normalizedPath = pathname.toLowerCase();
  const hideFooter = HIDE_FOOTER_PREFIXES.some((prefix) =>
    normalizedPath.startsWith(prefix),
  );

  return (
    <Container className={container}>
      <Header />
      <div className={wrapper}>
        <Outlet />
      </div>
      {!hideFooter && <Footer />}
    </Container>
  );
};

export default MainLayout;
