import ContentLoader from "react-content-loader";
import { Col, Row } from "react-bootstrap";

const ProductSkeleton = () => {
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
          viewBox="0 0 180 320"
          backgroundColor="#f3f4f6"
          foregroundColor="#ffffff"
        >
          {/* Product Image Frame */}
          <rect x="0" y="0" rx="12" ry="12" width="180" height="180" />
          {/* Title Line */}
          <rect x="0" y="195" rx="5" ry="5" width="145" height="16" />
          {/* Price Line */}
          <rect x="0" y="220" rx="5" ry="5" width="80" height="16" />
          {/* Stock/Max Notice Line */}
          <rect x="0" y="244" rx="4" ry="4" width="115" height="12" />
          {/* Add to Cart Button Bar */}
          <rect x="0" y="268" rx="10" ry="10" width="180" height="38" />
        </ContentLoader>
      </Col>
    ));

  return <Row>{renderSkeletons}</Row>;
};

export default ProductSkeleton;
