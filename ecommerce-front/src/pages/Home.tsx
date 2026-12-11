import { ArrowRight } from "lucide-react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GridList, Heading } from "@components/common";
import { Category, Product } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import type { TCategory, TProduct } from "@customTypes/index";
import { useCategories, useFeaturedProducts } from "@hooks/index";
import { fadeUp } from "@utilities/motion";
import { VALUE_PROPOSITIONS } from "../data/storefrontContent";
import styles from "./Home.module.css";

const Home = () => {
  const {
    loading: categoriesLoading,
    error: categoriesError,
    records: categories,
  } = useCategories();

  const {
    loading: featuredLoading,
    error: featuredError,
    productFullInfo: featuredProducts,
    isAuthenticated,
  } = useFeaturedProducts();

  const collectionCount = categories.length || 5;

  return (
    <div className={styles.homePage}>
      <section className={styles.heroSection}>
        <Row className="align-items-center g-4">
          <Col lg={7} className={styles.heroContent}>
            <span className={styles.heroBadge}>2026 Collection</span>
            <h1 className={styles.heroTitle}>
              Modern Everyday Clothing, Built to Last
            </h1>
            <p className={styles.heroSubtitle}>
              Clean cuts, breathable linen, cotton, and merino wool across
              menswear, womenswear, kids, and activewear.
            </p>
            <div className={styles.heroActions}>
              <Link to="/categories" className={styles.primaryCta}>
                Shop Categories
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link to="/products/women" className={styles.secondaryCta}>
                Women&apos;s Collection
              </Link>
            </div>

            <div className={styles.heroHighlights}>
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>
                  {collectionCount} Collections
                </span>
                <span className={styles.highlightLabel}>
                  Men, Women, Kids, Baby &amp; Sport
                </span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>
                  {featuredProducts.length > 0
                    ? `${featuredProducts.length} Featured Picks`
                    : "New Arrivals"}
                </span>
                <span className={styles.highlightLabel}>
                  Updated across departments
                </span>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightValue}>30-Day Returns</span>
                <span className={styles.highlightLabel}>
                  Easy size exchanges
                </span>
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className={styles.heroMediaFrame}>
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80"
                alt="Velora seasonal clothing rack"
              />
              <div className={styles.heroMediaTag}>
                <div>
                  <p className={styles.mediaTagTitle}>New Season Arrivals</p>
                  <p className={styles.mediaTagSub}>
                    Linen, Merino &amp; Organic Cotton
                  </p>
                </div>
                <span className={styles.mediaTagPill}>In Stock</span>
              </div>
            </div>
          </Col>
        </Row>
      </section>

      <motion.section
        className={styles.sectionBlock}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <Heading title="Shop by Category" />
        <Loading
          status={categoriesLoading}
          error={categoriesError}
          type="category"
        >
          <GridList<TCategory>
            records={categories}
            keyExtractor={(record) => record.id ?? record.prefix}
            renderItem={(record) => <Category {...record} />}
            emptyMessage="There are no categories"
            layout="category"
          />
        </Loading>
      </motion.section>

      <motion.section
        className={styles.sectionBlock}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <Heading title="Featured Products" />
        <Loading status={featuredLoading} error={featuredError} type="product">
          <GridList<TProduct>
            records={featuredProducts}
            keyExtractor={(record) => record.id}
            renderItem={(record) => <Product {...record} />}
            emptyMessage="There are no featured products"
          />
        </Loading>
        <div className={styles.sectionFooterAction}>
          <Link to="/categories" className={styles.outlineActionBtn}>
            View All Categories
          </Link>
        </div>
      </motion.section>

      <motion.section
        className={styles.sectionBlock}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <Heading title="Why Shop with Velora" />
        <Row className="g-4 mb-5">
          {VALUE_PROPOSITIONS.map(({ id, title, description, icon: Icon }) => (
            <Col key={id} xs={12} sm={6} lg={3}>
              <article className={styles.trustCard}>
                <div className={styles.trustIconBox}>
                  <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className={styles.trustTitle}>{title}</h3>
                <p className={styles.trustText}>{description}</p>
              </article>
            </Col>
          ))}
        </Row>

        <div className={styles.editorialBanner}>
          <div className={styles.bannerContent}>
            <span className={styles.bannerEyebrow}>Velora Account</span>
            <h2 className={styles.bannerTitle}>
              {isAuthenticated
                ? "Welcome Back to Velora"
                : "Create Your Velora Account"}
            </h2>
            <p className={styles.bannerSubtitle}>
              {isAuthenticated
                ? "Check your saved wishlist items, review past orders, or continue browsing new arrivals."
                : "Save items to your wishlist, keep your shopping bag synced, and track your orders in one place."}
            </p>
          </div>
          <div className={styles.bannerActions}>
            <Link
              to={isAuthenticated ? "/profile" : "/register"}
              className={styles.bannerPrimaryBtn}
            >
              {isAuthenticated ? "Go to Profile" : "Sign Up"}
            </Link>
            <Link to="/about-us" className={styles.bannerGhostBtn}>
              About Us
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;
