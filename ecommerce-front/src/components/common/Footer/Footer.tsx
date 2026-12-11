import { Mail, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp } from "@utilities/motion";
import styles from "./styles.module.css";

const Footer = () => {
  return (
    <motion.footer
      className={styles.footerContainer}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className={styles.footerTop}>
        <Row className="g-4">
          <Col lg={4} md={6} className={styles.brandColumn}>
            <Link to="/" className={styles.brandLink}>
              <span className={styles.brandMark} aria-hidden="true">
                V
              </span>
              <span className={styles.brandWordmark}>Velora</span>
            </Link>
            <p className={styles.brandTagline}>
              Thoughtfully made everyday clothing crafted for comfort, clean
              fit, and lasting durability.
            </p>
            <a
              href="mailto:support@velora-store.com"
              className={styles.supportRow}
            >
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>support@velora-store.com</span>
            </a>
          </Col>

          <Col lg={2} md={3} xs={6} className={styles.linkColumn}>
            <h4 className={styles.columnHeading}>Shop</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/categories" className={styles.footerLink}>
                  All Categories
                </Link>
              </li>
              <li>
                <Link to="/products/men" className={styles.footerLink}>
                  Men
                </Link>
              </li>
              <li>
                <Link to="/products/women" className={styles.footerLink}>
                  Women
                </Link>
              </li>
              <li>
                <Link to="/products/kids" className={styles.footerLink}>
                  Kids
                </Link>
              </li>
              <li>
                <Link to="/products/baby" className={styles.footerLink}>
                  Baby
                </Link>
              </li>
              <li>
                <Link to="/products/sport" className={styles.footerLink}>
                  Sport
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={3} xs={6} className={styles.linkColumn}>
            <h4 className={styles.columnHeading}>Customer Care</h4>
            <ul className={styles.linkList}>
              <li>
                <Link to="/profile" className={styles.footerLink}>
                  Account Info
                </Link>
              </li>
              <li>
                <Link to="/profile/orders" className={styles.footerLink}>
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className={styles.footerLink}>
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className={styles.footerLink}>
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/about-us" className={styles.footerLink}>
                  About Velora
                </Link>
              </li>
            </ul>
          </Col>

          <Col lg={3} md={12} className={styles.perksColumn}>
            <h4 className={styles.columnHeading}>Store Promise</h4>
            <div className={styles.perksList}>
              <div className={styles.perkItem}>
                <span className={styles.perkIcon}>
                  <Truck size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className={styles.perkTitle}>Free Express Shipping</p>
                  <p className={styles.perkSub}>On all orders over $150</p>
                </div>
              </div>
              <div className={styles.perkItem}>
                <span className={styles.perkIcon}>
                  <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className={styles.perkTitle}>30-Day Easy Returns</p>
                  <p className={styles.perkSub}>Complimentary size exchanges</p>
                </div>
              </div>
              <div className={styles.perkItem}>
                <span className={styles.perkIcon}>
                  <ShieldCheck
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className={styles.perkTitle}>Protected Checkout</p>
                  <p className={styles.perkSub}>Full order tracking &amp; care</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      <div className={styles.footerBottom}>
        <p className={styles.copyright}>© 2026 Velora. All rights reserved.</p>
        <div className={styles.bottomBadges}>
          <span className={styles.bottomBadge}>Modern Wardrobe Essentials</span>
          <span className={styles.bottomDot} aria-hidden="true">
            •
          </span>
          <span className={styles.bottomBadge}>
            Natural Linen, Merino &amp; Cotton
          </span>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
