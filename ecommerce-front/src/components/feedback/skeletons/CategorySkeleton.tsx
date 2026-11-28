import ContentLoader from "react-content-loader";
import { Col, Row } from "react-bootstrap";

const CategorySkeleton = () => {
  const renderSkeletons = Array(4)
    .fill(0)
    .map((_, idx) => (
      <Col
        key={idx}
        xs={6}
        md={3}
        className="d-flex justify-content-center mb-5 mt-2"
      >
        <ContentLoader
          speed={2}
          viewBox="0 0 180 240"
          backgroundColor="#f3f4f6"
          foregroundColor="#ffffff"
        >
          {/* Category Image Frame */}
          <rect x="0" y="0" rx="16" ry="16" width="180" height="180" />
          {/* Category Title Bar */}
          <rect x="25" y="200" rx="6" ry="6" width="130" height="18" />
        </ContentLoader>
      </Col>
    ));

  return <Row>{renderSkeletons}</Row>;
};

export default CategorySkeleton;
