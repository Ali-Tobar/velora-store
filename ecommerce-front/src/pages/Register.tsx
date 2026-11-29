import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Heading } from "@components/common";
import { Input } from "@components/forms";
import { signUpSchema, type signUpType } from "@validations/signUpSchema";
import { useCheckEmailAvailability } from "@hooks/index";

const Register = () => {
  // The schema provides the field types and validation rules.
  const {
    register,
    handleSubmit,
    formState: { errors },
    getFieldState,
    trigger,
  } = useForm<signUpType>({
    mode: "onBlur",
    resolver: zodResolver(signUpSchema),
  });

  const {
    emailAvailabilityStatus,
    enteredEmail,
    checkEmailAvailability,
    resetCheckEmailAvailability,
  } = useCheckEmailAvailability();

  const submitForm: SubmitHandler<signUpType> = (data) => {
    if (emailAvailabilityStatus === "notAvailable") return;
    console.log(data);
  };

  // Check availability only after the email passes validation.
  const emailOnBlurHandler = async (e: React.FocusEvent<HTMLInputElement>) => {
    await trigger("email");
    const value = e.target.value;
    const { isDirty, invalid } = getFieldState("email");
    if (isDirty && !invalid && enteredEmail !== value) {
      checkEmailAvailability(value);
    }
    // Clear an old result if the email becomes invalid.
    if (isDirty && invalid && enteredEmail) {
      resetCheckEmailAvailability();
    }
  };

  // Show schema errors before availability errors.
  const emailError = errors.email?.message
    ? errors.email.message
    : emailAvailabilityStatus === "notAvailable"
      ? "This email is already in use."
      : emailAvailabilityStatus === "failed"
        ? "Error from the server."
        : "";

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
              error={errors.firstName?.message}
            />
            <Input
              label="Last Name"
              name="lastName"
              register={register}
              error={errors.lastName?.message}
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
              error={errors.password?.message}
            />
            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              register={register}
              error={errors.confirmPassword?.message}
            />
            <Button
              className="text-white"
              type="submit"
              variant="info"
              disabled={emailAvailabilityStatus === "checking"}
            >
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
    </>
  );
};

export default Register;
