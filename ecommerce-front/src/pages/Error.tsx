import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { LottieHandler } from "@components/feedback";

const Error = () => {
  return (
    <Container className="notFound">
      <LottieHandler type="notFound" />
      {/* Replace this history entry so Back does not return to the error page. */}
      <Link to="/" replace={true}>
        How About going back to safety?
      </Link>
    </Container>
  );
};

export default Error;
