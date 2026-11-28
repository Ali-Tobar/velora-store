import ContentLoader from "react-content-loader";
import { Col, Row } from "react-bootstrap";

const CartSkeleton = () => {
  const renderSkeletons = Array(2)
    .fill(0)
    .map((_, idx) => (
      <Row key={idx} className="mb-4">
        <Col xs={12}>
          <ContentLoader
            speed={2}
            viewBox="0 0 500 130"
            backgroundColor="#f3f4f6"
            foregroundColor="#ffffff"
          >
            {/* Product Thumbnail */}
            <rect x="0" y="5" rx="12" ry="12" width="110" height="120" />
            {/* Title */}
            <rect x="130" y="15" rx="5" ry="5" width="160" height="16" />
            {/* Price */}
            <rect x="130" y="42" rx="5" ry="5" width="80" height="16" />
            {/* Remove Button */}
            <rect x="130" y="88" rx="8" ry="8" width="90" height="32" />
            {/* Quantity Label */}
            <rect x="410" y="35" rx="4" ry="4" width="60" height="12" />
            {/* Quantity Select */}
            <rect x="410" y="55" rx="8" ry="8" width="90" height="36" />
          </ContentLoader>
        </Col>
      </Row>
    ));

  return <>{renderSkeletons}</>;
};

export default CartSkeleton;
