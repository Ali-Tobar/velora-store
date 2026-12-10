import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { GridList, Heading } from "@components/common";
import { Category, Product } from "@components/ecommerce";
import { Loading } from "@components/feedback";
import { useCategories, useFeaturedProducts } from "@hooks/index";
import type { TCategory, TProduct } from "@customTypes/index";
import styles from "./Home.module.css";

const VALUE_PROPOSITIONS = [
  {
    id: "shipping",
    title: "Complimentary Shipping",
    description:
      "Fast, tracked express delivery on all orders over $150 with plastic-free packaging.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    id: "returns",
    title: "30-Day Easy Returns",
    description:
      "Seamless size exchanges and complimentary returns within 30 days of delivery.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="1 4 1 10 7 10" />
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
      </svg>
    ),
  },
  {
    id: "checkout",
    title: "Secure Checkout",
    description:
      "Protected account authentication and instant order history inside your profile.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    id: "quality",
    title: "Curated Quality",
    description:
      "Thoughtfully tailored staples in breathable linen, merino wool, and organic cotton.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

// Storefront home page combining hero, categories, featured products, and brand pillars.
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

  return (
    <div className={styles.homePage}>
      {/* 1. Editorial Hero Section */}
      <section className={styles.heroSection}>
        <Row className="align-items-center g-4">
          <Col lg={7}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>New Collection 2026</span>
              <h1 className={styles.heroTitle}>
                Curated Modern Fashion for Every Season
              </h1>
              <p className={styles.heroSubtitle}>
                Discover timeless silhouettes, breathable natural textiles, and
                elevated everyday essentials thoughtfully crafted for modern
                living.
              </p>
              <div className={styles.heroActions}>
                <Link to="/categories" className={styles.primaryCta}>
                  Explore Categories
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link to="/products/women" className={styles.secondaryCta}>
                  Shop Women&apos;s Edit
                </Link>
              </div>

              <div className={styles.heroHighlights}>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightValue}>5 Collections</span>
                  <span className={styles.highlightLabel}>
                    Men, Women, Kids, Baby &amp; Sport
                  </span>
                </div>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightValue}>25+ Essentials</span>
                  <span className={styles.highlightLabel}>
                    Tailored wardrobe staples
                  </span>
                </div>
                <div className={styles.highlightItem}>
                  <span className={styles.highlightValue}>30-Day Returns</span>
                  <span className={styles.highlightLabel}>
                    Complimentary exchanges
                  </span>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className={styles.heroMediaWrapper}>
              <div className={styles.heroMediaFrame}>
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80"
                  alt="Velora curated modern apparel collection"
                />
                <div className={styles.heroMediaTag}>
                  <div>
                    <p className={styles.mediaTagTitle}>
                      Tailored Everyday Wardrobes
                    </p>
                    <p className={styles.mediaTagSub}>
                      Linen, Merino &amp; Organic Cotton
                    </p>
                  </div>
                  <span className={styles.mediaTagPill}>New Edit</span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </section>

      {/* 2. Shop by Category Section */}
      <section className={styles.sectionBlock}>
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
          />
        </Loading>
      </section>

      {/* 3. Featured Collection Section */}
      <section className={styles.sectionBlock}>
        <Heading title="Featured Collection" />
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
            Browse All Collections
          </Link>
        </div>
      </section>

      {/* 4. Brand Value Propositions & Bottom Editorial Banner */}
      <section className={styles.sectionBlock}>
        <Heading title="The Velora Standard" />
        <Row className="g-4 mb-5">
          {VALUE_PROPOSITIONS.map((item) => (
            <Col key={item.id} xs={12} sm={6} lg={3}>
              <div className={styles.trustCard}>
                <div className={styles.trustIconBox}>{item.icon}</div>
                <h3 className={styles.trustTitle}>{item.title}</h3>
                <p className={styles.trustText}>{item.description}</p>
              </div>
            </Col>
          ))}
        </Row>

        <div className={styles.editorialBanner}>
          <div className={styles.bannerContent}>
            <span className={styles.bannerEyebrow}>Velora Members</span>
            <h2 className={styles.bannerTitle}>
              {isAuthenticated
                ? "Your Personalized Wardrobe Awaits"
                : "Join the Velora Circle"}
            </h2>
            <p className={styles.bannerSubtitle}>
              {isAuthenticated
                ? "Manage your saved wishlist pieces, track past orders, and discover fresh arrivals tailored to your style."
                : "Create an account to save wishlist favorites, sync your shopping bag, and track every order seamlessly."}
            </p>
          </div>
          <div className={styles.bannerActions}>
            <Link
              to={isAuthenticated ? "/profile" : "/register"}
              className={styles.bannerPrimaryBtn}
            >
              {isAuthenticated ? "View My Profile" : "Create Free Account"}
            </Link>
            <Link to="/about-us" className={styles.bannerGhostBtn}>
              Our Brand Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
