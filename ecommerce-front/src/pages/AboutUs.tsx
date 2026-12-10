import { ArrowRight } from "lucide-react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Heading } from "@components/common";
import { useCategories } from "@hooks/index";
import { BRAND_PILLARS } from "../data/storefrontContent";
import styles from "./AboutUs.module.css";

const AboutUs = () => {
  const { records: categories } = useCategories();
  const departmentCount = categories.length || 5;

  return (
    <div className={styles.aboutPage}>
      <section>
        <Heading title="About Velora" />
        <div className={styles.storyCard}>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <span className={styles.storyEyebrow}>Our Store</span>
              <h2 className={styles.storyTitle}>
                Simple, Well-Made Clothing for Everyday Wear
              </h2>
              <p className={styles.storyParagraph}>
                Velora is a clothing store focused on practical wardrobe staples.
                We put fit, fabric weight, and clean stitching first so every
                shirt, jacket, and pair of trousers holds up to regular wear.
              </p>
              <p className={styles.storyParagraph}>
                Our catalog spans {departmentCount} core departments—Men, Women,
                Kids, Baby, and Sport—making it straightforward to shop everyday
                essentials for the whole family in one place.
              </p>
              <Link to="/categories" className={styles.storyBtn}>
                Browse Categories
                <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Col>
            <Col lg={6}>
              <div className={styles.storyImageFrame}>
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
                  alt="Velora retail storefront display"
                />
              </div>
            </Col>
          </Row>
        </div>
      </section>

      <section>
        <Row className="g-4">
          {BRAND_PILLARS.map((pillar) => (
            <Col key={pillar.index} md={4}>
              <article className={styles.pillarCard}>
                <span className={styles.pillarIndex}>{pillar.index}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.description}</p>
              </article>
            </Col>
          ))}
        </Row>
      </section>

      <section className={styles.metricsStrip}>
        <Row className="g-4">
          <Col xs={12} md={4} className={styles.metricItem}>
            <p className={styles.metricValue}>{departmentCount} Departments</p>
            <p className={styles.metricLabel}>
              Men, Women, Kids, Baby, and Sport
            </p>
          </Col>
          <Col xs={12} md={4} className={styles.metricItem}>
            <p className={styles.metricValue}>Natural Fabrics</p>
            <p className={styles.metricLabel}>
              Cotton, linen, and merino wool staples
            </p>
          </Col>
          <Col xs={12} md={4} className={styles.metricItem}>
            <p className={styles.metricValue}>30-Day Returns</p>
            <p className={styles.metricLabel}>
              Straightforward exchanges and refunds
            </p>
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default AboutUs;
