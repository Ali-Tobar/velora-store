import { Outlet, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import { motion } from "framer-motion";
import { Header, Footer } from "@components/common";
import { EASE_OUT } from "@utilities/motion";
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
        {/* Fade the new page in whenever the route changes. */}
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          <Outlet />
        </motion.div>
      </div>
      {!hideFooter && <Footer />}
    </Container>
  );
};

export default MainLayout;
