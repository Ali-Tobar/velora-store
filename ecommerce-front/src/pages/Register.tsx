import { Button, Col, Form, Row, Spinner } from "react-bootstrap";
import { Navigate } from "react-router-dom";
import { Heading } from "@components/common";
import { Input } from "@components/forms";
import { useRegister } from "@hooks/index";

const Register = () => {
  const {
    loading,
    error,
    accessToken,
    formErrors,
    register,
    handleSubmit,
    emailAvailabilityStatus,
    emailOnBlurHandler,
    submitForm,
  } = useRegister();

  // Show schema errors before availability errors.
  const emailError = formErrors.email?.message
    ? formErrors.email.message
    : emailAvailabilityStatus === "notAvailable"
      ? "This email is already in use."
      : emailAvailabilityStatus === "failed"
        ? "Error from the server."
        : "";

  // Registered users should continue to the storefront instead.
  if (accessToken) {
    return <Navigate replace to="/" />;
  }
  return (
    <>
      <Heading title="User Registration" />
      <Row>
        <Col xs={12} md={{ span: 6, offset: 3 }}>
          {/* Check the form before calling submitForm. */}
          <Form onSubmit={handleSubmit(submitForm)}>
            {/* Connect each input to the form and pass its error message. */}
            <Input
              label="First Name"
              name="firstName"
              register={register}
              error={formErrors.firstName?.message}
            />
            <Input
              label="Last Name"
              name="lastName"
              register={register}
              error={formErrors.lastName?.message}
            />
            <Input
              label="Email address"
              name="email"
              register={register}
              onBlur={emailOnBlurHandler}
              error={emailError}
              formText={
                emailAvailabilityStatus === "checking"
                  ? "We're currently checking the availability of this email address. Please wait a moment."
                  : ""
              }
              success={
                emailAvailabilityStatus === "available"
                  ? "This email is available for use."
                  : ""
              }
              disabled={emailAvailabilityStatus === "checking"}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              register={register}
              error={formErrors.password?.message}
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              register={register}
              error={formErrors.confirmPassword?.message}
            />
            {/* Block repeat submissions while checking email or creating the account. */}
            <Button
              className="text-white d-inline-flex align-items-center justify-content-center gap-2"
              type="submit"
              variant="info"
              disabled={
                emailAvailabilityStatus === "checking" || loading === "pending"
              }
            >
              {loading === "pending" ? (
                <>
                  <Spinner animation="border" size="sm" aria-hidden="true" />
                  <span className="small fw-medium">Loading...</span>
                </>
              ) : (
                "Submit"
              )}
            </Button>
            {/* Show registration errors returned by the server. */}
            {error && <p className="text-danger mt-2">{error}</p>}
          </Form>
        </Col>
      </Row>
    </>
  );
};

export default Register;
