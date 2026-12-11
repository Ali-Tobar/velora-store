
import { Button, Col, Form, Row, Alert, Spinner } from "react-bootstrap";
import { Navigate } from "react-router-dom";

import { Heading } from "@components/common";
import { Input } from "@components/forms";
import { useLogin } from "@hooks/index";

import styles from "./Login.module.css";

const Login = () => {
  const {
    loading,
    error,
    accessToken,
    redirectTo,
    formErrors,
    searchParams,
    register,
    handleSubmit,
    submitForm,
  } = useLogin();

  // Signed-in users do not need to see the login form.
  if (accessToken) {
    return <Navigate replace to={redirectTo} />;
  }
  return (
    <>
      <Heading title="User Login" />
      <Row>
        <Col xs={12} md={{ span: 6, offset: 3 }}>
          {/* Show the reason for arriving here from a protected page or registration. */}
          {searchParams.get("message") === "login_required" && (
            <Alert variant="info">You need to login to view this content</Alert>
          )}
          {searchParams.get("message") === "account_created" && (
            <Alert variant="success">
              Your account successfully created, please login!
            </Alert>
          )}
          <Form onSubmit={handleSubmit(submitForm)}>
            {/* register connects each input, and errors provides its message. */}
            <Input
              label="Email address"
              name="email"
              register={register}
              error={formErrors.email?.message}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              register={register}
              error={formErrors.password?.message}
            />
            {/* Prevent duplicate requests and show progress while login is pending. */}
            <Button
              className={styles.submitButton}
              type="submit"
              variant="info"
              disabled={loading === "pending"}
            >
              {loading === "pending" ? (
                <>
                  <Spinner animation="border" size="sm" aria-hidden="true" />
                  <span>Loading...</span>
                </>
              ) : (
                "Submit"
              )}
            </Button>
            {/* Display server-side login errors beside the form. */}
            {error && <p className="text-danger mt-2">{error}</p>}
          </Form>
        </Col>
      </Row>
    </>
  );
};

export default Login;
