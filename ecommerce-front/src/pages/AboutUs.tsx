import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Heading } from "@components/common";
import styles from "./AboutUs.module.css";

const BRAND_PILLARS = [
  {
    index: "01",
    title: "Design Philosophy",
    description:
      "We favor clean, enduring silhouettes over fleeting micro-trends so every piece integrates effortlessly into your existing wardrobe.",
  },
  {
    index: "02",
    title: "Material Integrity",
    description:
      "From breathable tailored linen to combed organic cotton and fine merino wool, we source textiles chosen for comfort and longevity.",
  },
  {
    index: "03",
    title: "Everyday Versatility",
    description:
      "Every collection—from tailored menswear and womenswear to kids and active essentials—is cut for modern movement and daily ease.",
  },
];

// Editorial brand story page for Velora.
const AboutUs = () => {
  return (
    <div className={styles.aboutPage}>
      <section>
        <Heading title="About Velora" />
        <div className={styles.storyCard}>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <span className={styles.storyEyebrow}>Our Brand Story</span>
              <h2 className={styles.storyTitle}>
                Designed for Quiet Confidence and Modern Living
              </h2>
              <p className={styles.storyParagraph}>
                Velora was founded with a straightforward ambition: to build a
                thoughtfully curated wardrobe destination where refined tailoring
                meets everyday comfort.
              </p>
              <p className={styles.storyParagraph}>
                Instead of overwhelming closets with disposable pieces, we focus
                on versatile essentials across five distinct collections—Men,
                Women, Kids, Baby, and Sport—each selected for balanced fit and
                lasting craft.
              </p>
              <Link to="/categories" className={styles.storyBtn}>
                Explore the Collections
              </Link>
            </Col>
            <Col lg={6}>
              <div className={styles.storyImageFrame}>
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
                  alt="Inside the Velora modern fashion studio"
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
              <div className={styles.pillarCard}>
                <span className={styles.pillarIndex}>{pillar.index}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarText}>{pillar.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </section>

      <section className={styles.metricsStrip}>
        <Row className="g-4">
          <Col xs={12} md={4}>
            <div className={styles.metricItem}>
              <p className={styles.metricValue}>5 Collections</p>
              <p className={styles.metricLabel}>
                Curated categories for the whole family
              </p>
            </div>
          </Col>
          <Col xs={12} md={4}>
            <div className={styles.metricItem}>
              <p className={styles.metricValue}>25+ Pieces</p>
              <p className={styles.metricLabel}>
                Seasonless wardrobe essentials
              </p>
            </div>
          </Col>
          <Col xs={12} md={4}>
            <div className={styles.metricItem}>
              <p className={styles.metricValue}>30 Days</p>
              <p className={styles.metricLabel}>
                Effortless returns and exchanges
              </p>
            </div>
          </Col>
        </Row>
      </section>
    </div>
  );
};

export default AboutUs;
